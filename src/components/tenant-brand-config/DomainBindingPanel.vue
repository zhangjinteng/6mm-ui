<script setup lang="ts">
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { MmButton } from '../button'
import { MmDialog } from '../dialog'
import { MmInput } from '../input'
import { MmIcon } from '../icon'
import { getDomain } from 'tldts'
import type { DomainBindingRow, DomainBindingRequest, DomainQuota, TenantBrandSettingsProps } from './model'

const p=defineProps<{siteId:string; configVersion?:string; published?:string[]; request:DomainBindingRequest; editable:boolean; disabled:boolean; english:boolean; saveQuota?:TenantBrandSettingsProps['saveDomainQuota']; domainRemovalWarning?:TenantBrandSettingsProps['domainRemovalWarning']}>()
const emit=defineEmits<{ updated:[names:string[]]; publication:[] }>()
const rows=ref<DomainBindingRow[]>([]), input=ref(''), busy=ref(false), error=ref(''), copied=ref('')
const quota=ref<DomainQuota>(), limitDraft=ref('')
const apexReady=ref(false)
const validLimit=computed(()=>/^(?:[1-9]|1[0-9]|20)$/.test(limitDraft.value))
const canSaveLimit=computed(()=>validLimit.value && !!quota.value && Number(limitDraft.value)!==quota.value.limit)
const full=computed(()=>!!quota.value && quota.value.used>=quota.value.limit)
let disposed=false, timer:ReturnType<typeof setTimeout>, loaded=false
const t=(zh:string,en:string)=>p.english?en:zh
const selectedDomain=ref('')
const selected=computed(()=>rows.value.find(r=>r.domain===selectedDomain.value))
const stage=computed(()=>{
  const row=selected.value
  if(!row)return 1
  if(!['waiting_for_dns','waiting_for_platform_ips'].includes(row.status))return 3
  return row.ownershipVerified?2:1
})
const step=ref(1)
watch(stage,n=>{step.value=n})
let pendingPublication=false
function selectDomain(domain:string){
  selectedDomain.value=domain;step.value=stage.value;copied.value='';error.value=''
  if(!domain && pendingPublication){pendingPublication=false;emit('publication')}
}
const steps=computed(()=>[t('验证域名','Verify domain'),t('配置 DNS','Configure DNS'),t('HTTPS 与启用','HTTPS and activation')])
const records=computed(()=>selected.value?.dnsRecords.filter(r=>step.value===1?r.type==='TXT':r.type!=='TXT')??[])
const checking=ref(false)
const routingVerified=computed(()=>['creating','provisioning','pending_validation','deploying','publishing','active','certificate_error'].includes(selected.value?.status??''))
const displayRows=computed<DomainBindingRow[]>(()=>{
  const managed=new Set(rows.value.map(row=>row.domain))
  return [...rows.value,...(p.published??[]).filter(domain=>!managed.has(domain)).map(domain=>({domain,status:'published',dnsRecords:[]}))]
})
function hostnameKind(name:string){
  if(!name || /[\s/:@?#%\\]/u.test(name))return
  try {
    const host=new URL('https://'+name).hostname.replace(/\.$/,'')
    const root=getDomain(host,{allowPrivateDomains:true})
    if(root)return root===host?'root':'subdomain'
  } catch { /* Other invalid input is handled by the existing form validation. */ }
}
function domainType(name:string){
  const kind=hostnameKind(name)
  return !kind?'—':kind==='root'?t('根域名','Root domain'):t('子域名','Subdomain')
}
const rootBlocked=computed(()=>!apexReady.value && hostnameKind(input.value.trim())==='root')
const hasDetails=(r:DomainBindingRow)=>!r.role&&r.status!=='published'
const labels:Record<string,[string,string]>={
  published:['已配置','Configured'],
  waiting_for_platform_ips:['等待平台固定 IP','Waiting for platform IPs'],waiting_for_dns:['等待 DNS 验证','Waiting for DNS'],
  creating:['正在提交开通','Creating'],provisioning:['开通中','Provisioning'],pending_validation:['证书验证中','Validating certificate'],
  deploying:['部署中','Deploying'],publishing:['正在发布到站点','Publishing to site'],active:['已启用','Active'],deleting:['解绑中','Removing'],
  cleanup_paused:['解绑清理已暂停，请联系运维核查','Unbinding cleanup is paused. Contact operations.'],
  disabled:['已禁用，请联系运维','Disabled; contact support'],certificate_error:['证书异常，请检查 DNS','Certificate error; check DNS'],
  not_found:['绑定未找到，请联系运维','Binding not found; contact support']
}
const title=(s:string)=>labels[s]?.[p.english?1:0]??s
const inProgress=(status:string)=>['creating','provisioning','pending_validation','deploying','publishing','deleting'].includes(status)
async function run(action:Parameters<DomainBindingRequest>[1]|'quota'='list', domain?:string, background=false) {
  if(disposed||busy.value||(action!=='list'&&(!p.editable||p.disabled)))return
  if(action==='prepare'&&(full.value||rootBlocked.value))return
  if(action==='quota'&&(!p.saveQuota||!canSaveLimit.value))return
  const last = action==='remove' && p.published?.length===1 && p.published[0]===domain
  clearTimeout(timer)
  try{
    if(action==='remove'){
      if(!domain)return
      const row=rows.value.find(item=>item.domain===domain)
      let warning=''
      if(p.domainRemovalWarning && (row?.status==='active' || p.published?.includes(domain))){
        busy.value=true
        warning=await p.domainRemovalWarning(p.siteId)
        if(disposed || selectedDomain.value!==domain || !p.editable || p.disabled)return
      }
      if(!confirmRemoval(domain, last, row, warning))return
    }
    busy.value=true; error.value=''
    checking.value=action==='verify'
    if(action==='quota'){
      const result=await p.saveQuota!(p.siteId,Number(limitDraft.value))
      if(!disposed){ quota.value=result.quota; limitDraft.value=String(result.quota.limit) }
      return
    }
    const result=background ? await p.request(p.siteId,'list',undefined,undefined,{background:true})
      : last ? await p.request(p.siteId,'removeLast',domain,p.configVersion)
      : await p.request(p.siteId,action,domain)
    if(disposed)return
    apexReady.value=result.apexReady===true
    if(result.quota){
      if(!quota.value || limitDraft.value===String(quota.value.limit)) limitDraft.value=String(result.quota.limit)
      quota.value=result.quota
    }
    const active=(items:DomainBindingRow[])=>JSON.stringify(items.filter(r=>!r.role&&r.status==='active').map(r=>r.domain).sort())
    const changed=loaded&&active(rows.value)!==active(result.bindings)
    rows.value=result.bindings; loaded=true
    emit('updated',rows.value.filter(r=>!r.role).map(r=>r.domain))
    if(last){ selectDomain(''); emit('publication') }
    else if(changed&&!p.disabled){
      if(selectedDomain.value)pendingPublication=true
      else emit('publication')
    }
    if(action==='prepare' && domain){
      // The API returns canonical ASCII hostnames, including for IDN input.
      const hostname=new URL('https://'+domain).hostname.toLowerCase().replace(/\.$/,'')
      selectDomain(hostname); input.value=''
    }
    if(selectedDomain.value && !selected.value)selectDomain('')
  }catch(e){
    if(!disposed)error.value=(e as {response?:{data?:{msg?:string}}})?.response?.data?.msg || (typeof e==='string'?e:(e as Error)?.message) || t('操作失败，请刷新重试','Request failed; please refresh')
  }finally{
    busy.value=false; checking.value=false
    if(!disposed&&rows.value.some(r=>r.dnsAutoChecking||(!r.retryable&&inProgress(r.status))))timer=setTimeout(()=>void run('list',undefined,true),15000)
  }
}
function confirmRemoval(domain:string, last:boolean, row:DomainBindingRow|undefined, warning:string) {
  const lines=[last
    ? t(`确认解绑最后一个域名 ${domain}？解绑后站点会保留，但用户将无法通过该域名访问。`,`Remove the last domain ${domain}? The site will be kept but will no longer be accessible via this domain.`)
    : t('确认解绑或取消接入：','Remove or cancel binding: ')+domain+'?']
  if(row?.dependencies?.length) lines.push(t('解绑该 DNS 区域最后一个网站域名时，自动绑定的 API/WS 也会解绑。','Removing the last website in this DNS zone also removes its automatically bound API and WS domains.'))
  if(warning) lines.push(warning)
  return window.confirm(lines.join('\n'))
}
async function copy(value:string,cell:string){try{await navigator.clipboard.writeText(value);copied.value=cell}catch{error.value=t('请手动复制记录值','Please copy the value manually')}}
onMounted(()=>void run());onBeforeUnmount(()=>{disposed=true;clearTimeout(timer)})
</script>
<template>
  <section class="wl-bindings" :aria-label="t('域名接入','Domain onboarding')">
    <div class="wl-bindings__line"><strong>{{t('域名接入','Domain onboarding')}}</strong>
      <MmButton size="sm" :disabled="busy" @click="run()">{{t('刷新状态','Refresh')}}</MmButton></div>
    <div v-if="quota" class="wl-bindings__line">
      <span>{{t('域名配额：已用','Domains used:')}} {{quota.used}} / {{quota.limit}}</span>
      <div v-if="editable && saveQuota" class="wl-bindings__actions">
        <label class="wl-bindings__quota">{{t('分配上限','Limit')}}
          <MmInput v-model="limitDraft" size="sm" type="number" inputmode="numeric" min="1" max="20" step="1"
            placeholder="1–20" :aria-invalid="!validLimit" :disabled="busy||disabled" />
        </label>
        <MmButton size="sm" :disabled="busy||disabled||!canSaveLimit" @click="run('quota')">{{t('保存配额','Save limit')}}</MmButton>
      </div>
    </div>
    <small v-if="full">{{t('名额已用完，已有域名不受影响。','No slots available. Existing domains are unaffected.')}}</small>
    <form v-if="editable" class="wl-bindings__line" @submit.prevent="run('prepare',input.trim())">
      <MmInput v-model="input" :aria-label="t('新域名','New hostname')" :aria-invalid="rootBlocked" placeholder="shop.example.com" :maxlength="253" :disabled="busy||disabled" />
      <MmButton native-type="submit" :disabled="full||busy||disabled||rootBlocked||!input.trim()">{{t('添加域名','Add domain')}}</MmButton>
    </form>
    <p v-if="editable && rootBlocked" role="alert">{{t('暂不支持根域名的添加','Adding root domains is not supported yet.')}}</p>
    <small>{{t('已有线上流量的域名请先联系运维迁移；无需更换 DNS 服务器。','For an existing live site, contact operations before changing DNS.')}}</small>
    <p v-if="error && !selected" role="alert">{{error}}</p>
    <div v-if="displayRows.length" class="brand-domain-frame">
      <table class="brand-domain-table" :aria-label="t('已配置及接入中的域名','Configured and onboarding domains')">
        <thead><tr><th>{{t('域名','Domain')}}</th><th>{{t('类型','Type')}}</th><th>{{t('状态','Status')}}</th><th>{{t('操作','Actions')}}</th></tr></thead>
        <tbody v-for="r in displayRows" :key="r.domain">
          <tr><td><span class="brand-domain-name"><MmIcon name="globe" :size="16"/>
            <a v-if="!r.role && !r.domain.includes('*') && hostnameKind(r.domain)" :href="'https://'+r.domain" target="_blank"
              rel="noopener noreferrer" :title="t('在新标签页打开域名','Open domain in a new tab')"><strong>{{r.domain}}</strong></a>
            <strong v-else>{{r.domain}}</strong>
          </span></td>
            <td>{{r.role ? r.role.toUpperCase() : domainType(r.domain)}}</td>
            <td><span class="brand-domain-badge" :title="r.role ? r.error || undefined : undefined" :class="{'is-active':r.status==='active','is-waiting':r.status==='waiting_for_dns','is-error':r.error||r.retryable}">{{title(r.status)}}</span></td>
            <td><button v-if="r.role && r.status==='deleting' && (r.retryable||r.canRetryEarly) && editable" type="button" class="brand-domain-manage" :disabled="busy||disabled" @click="run('retry',r.domain)">{{t('重试解绑','Retry unbinding')}}</button>
            <button v-else-if="hasDetails(r)" type="button" class="brand-domain-manage" aria-haspopup="dialog" @click="selectDomain(r.domain)">
              {{editable?t('管理','Manage'):t('查看','View')}}<MmIcon name="chevron-right" :size="14"/>
            </button><span v-else>—</span></td>
          </tr>
        </tbody>
      </table>
    </div>
    <MmDialog :model-value="!!selected" :title="t('配置域名','Configure domain')" :width="step===2?800:680"
      :subtitle="selected ? selected.domain+' · '+domainType(selected.domain) : undefined"
      @update:model-value="open=>{if(!open)selectDomain('')}">
      <div v-if="selected" class="wl-bindings__details">
        <nav class="wl-steps" :aria-label="t('域名接入步骤','Domain setup steps')">
          <button v-for="(name,i) in steps" :key="i" type="button" :disabled="i+1>stage" :aria-current="step===i+1?'step':undefined" @click="step=i+1"><b>{{i+1}}</b>{{name}}</button>
        </nav>
        <div class="wl-bindings__line"><strong>{{step===1?t('验证域名归属','Verify ownership'):step===2?t('配置网站解析','Configure routing'):steps[2]}}</strong>
          <span class="brand-domain-badge" role="status" :class="{'is-active':step===1?selected.ownershipVerified:step===2?routingVerified:selected.status==='active'}">
            {{step===1?(selected.ownershipVerified?t('已验证','Verified'):t('待验证','Not verified')):step===2?(routingVerified?t('已生效','Verified'):t('待验证','Not verified')):title(selected.status)}}
          </span></div>
        <p v-if="selected.error" role="status">{{selected.error}}</p>
        <p v-if="error" role="alert">{{error}}</p>
        <p v-if="step===2 && selected.dnsAutoChecking" class="wl-dns-notice" role="status">
          {{t('DNS 解析尚未完全生效，系统将自动检测，您可以关闭此窗口，解析生效后将自动开通。','DNS changes are still propagating. You can close this window. We will check automatically and activate the domain once all records are verified.')}}
        </p>
        <p v-else-if="step===2 && selected.dnsCheckExpired" class="wl-dns-notice" role="status">
          {{t('已等待 60 分钟，自动检测已暂停。请核对解析记录后点击「立即检测」。','Automatic checks paused after 60 minutes. Review your records and select Check now.')}}
        </p>
        <template v-if="step<3">
          <p v-if="records.length">{{step===1?(records[0].ownershipZone?t(`请在 ${records[0].ownershipZone} 配置并保留此 TXT。若已配置相同值，无需重复添加。`,`Keep this TXT in ${records[0].ownershipZone}. An existing matching record can be reused.`):t('在域名的 DNS 中添加以下 TXT 记录。','Add this TXT record in DNS.')):t('在 DNS 中添加以下网站解析记录。','Add these routing records in DNS.')}}</p>
          <small v-if="step===1 && records[0]?.ownershipZone">{{t(`若 DNS 面板自动补全区域后缀，主机记录只填 ${records[0].name}。`,`If your DNS provider appends the zone, enter only ${records[0].name} as the host.`)}}</small>
          <div v-if="records.length" class="brand-domain-frame"><table class="wl-records" :class="{'is-routing':step===2}"><thead><tr><th>{{t('类型','Type')}}</th><th>{{t('主机记录','Host')}}</th><th>{{t('记录值','Value')}}</th><th v-if="step===2">{{t('验证状态','Verification')}}</th></tr></thead>
            <tbody v-for="rec in records" :key="rec.type+rec.name"><tr v-for="v in rec.values" :key="v"><td>{{rec.type}}</td>
              <td v-for="(value,j) in [rec.name,v]" :key="j">
                <span class="wl-record-cell"><code>{{value}}</code>
                  <MmButton size="sm" icon-only :aria-label="t('复制 ','Copy ')+value" @click="copy(value,rec.name+':'+v+':'+j)"><MmIcon :name="copied===rec.name+':'+v+':'+j?'check':'copy'" :size="14"/></MmButton>
                </span>
              </td>
              <td v-if="step===2">
                <span v-if="routingVerified||rec.verified" class="wl-dns-state is-verified"><MmIcon name="circle-check" :size="15"/>{{t('已验证','Verified')}}</span>
                <span v-else class="wl-dns-state"><MmIcon v-if="selected.dnsAutoChecking||checking" class="wl-dns-spinner" name="loader-circle" :size="15"/>{{t('等待生效','Pending')}}</span>
              </td>
            </tr></tbody></table></div>
          <p v-else>{{selected.status==='waiting_for_platform_ips'?title(selected.status):t('暂无 DNS 记录','No DNS records available')}}</p>
        </template>
        <template v-else>
          <dl class="wl-progress" aria-live="polite"><div><dt>{{t('域名接入状态','Domain connection status')}}</dt><dd>{{title(selected.status)}}</dd></div>
            <div><dt>{{t('HTTPS 证书','HTTPS certificate')}}</dt><dd>{{selected.progress?.certificateStatus || (selected.status==='active'?t('已签发','Issued'):t('等待上游状态','Awaiting status'))}}</dd></div>
            <div><dt>{{t('CDN 接入','CDN deployment')}}</dt><dd>{{selected.progress?.deploymentStatus || selected.progress?.domainStatus || (selected.status==='active'?t('已就绪','Ready'):t('等待上游状态','Awaiting status'))}}</dd></div>
            <div v-for="item in selected.dependencies || []" :key="item.domain"><dt>{{item.domain}}</dt><dd>{{item.status==='conflict'?t('域名无法重复绑定','Domain already in use'):title(item.status)}}</dd></div>
          </dl>
          <p v-if="selected.status==='active'" class="wl-complete">https://{{selected.domain}} {{t('已完成接入。','is active.')}}</p>
        </template>
      </div>
      <template #footer>
        <div v-if="selected && editable && selected.status!=='cleanup_paused'" class="wl-bindings__actions">
          <MmButton v-if="!inProgress(selected.status)" size="sm" :disabled="busy||disabled" @click="run('remove',selected.domain)">{{step===2 && selected.status==='waiting_for_dns'?t('取消接入','Cancel setup'):t('取消接入 / 解绑','Cancel / remove')}}</MmButton>
          <MmButton v-if="step===1 && selected.status==='waiting_for_dns' && !selected.ownershipVerified" size="sm" variant="primary" :disabled="busy||disabled" @click="run('verifyOwnership',selected.domain)">{{t('验证域名归属','Verify ownership')}}</MmButton>
          <MmButton v-if="step===2 && selected.status==='waiting_for_dns' && selected.ownershipVerified" size="sm" variant="primary" :loading="checking" :disabled="busy||disabled" @click="run('verify',selected.domain)">{{t('立即检测','Check now')}}</MmButton>
        </div>
        <div class="wl-bindings__actions">
          <MmButton v-if="editable && selected && selected.status!=='cleanup_paused' && (selected.canRetryEarly || selected.retryable)" size="sm"
            :disabled="busy||disabled" @click="run('retry',selected.domain)"><MmIcon name="refresh-cw" :size="14"/>{{t('手动重试','Retry manually')}}</MmButton>
          <MmButton size="sm" @click="selectDomain('')">{{t('关闭','Close')}}</MmButton>
        </div>
      </template>
    </MmDialog>
  </section>
</template>
<style scoped>
.wl-dns-notice{margin:0;padding:10px 12px;border-radius:6px;background:var(--mm-color-warning-soft);color:var(--mm-color-warning);line-height:1.6}
.wl-record-cell{display:flex;align-items:center}
.wl-record-cell button{flex:none}
.wl-dns-state{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;color:var(--mm-color-warning)}
.wl-dns-state.is-verified{color:var(--mm-color-success)}
.wl-dns-spinner{animation:wl-dns-spin 1s linear infinite}
@keyframes wl-dns-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.wl-dns-spinner{animation:none}}
.wl-steps{display:flex;gap:4px;border-bottom:1px solid var(--mm-color-line)}.wl-steps button{display:flex;align-items:center;justify-content:center;gap:6px;flex:1;background:none;border:0;border-bottom:2px solid transparent;padding:10px 2px;color:var(--mm-color-text-muted);font:inherit;cursor:pointer}.wl-steps button:disabled{opacity:.55;cursor:default}.wl-steps [aria-current=step]{color:var(--mm-color-primary);border-color:currentColor}.wl-steps b{border:1px solid currentColor;border-radius:50%;width:1.4em;line-height:1.4;text-align:center}
.wl-records{border-collapse:collapse;width:100%;font-size:13px}.wl-records th,.wl-records td{text-align:start;padding:8px;overflow-wrap:anywhere}.wl-records th{background:var(--mm-color-bg);color:var(--mm-color-text-muted)}.wl-records td{border-top:1px solid var(--mm-color-line)}.wl-records code{overflow-wrap:anywhere;margin-inline-end:5px}
.wl-records.is-routing td:nth-child(2) code{min-width:3ch}
@media(min-width:621px){
  .wl-records.is-routing{table-layout:fixed}
  .wl-records.is-routing :is(th,td){box-sizing:border-box;padding:10px 20px}
  .wl-records.is-routing th:first-child{width:16%}
  .wl-records.is-routing th:nth-child(2){width:19%}
  .wl-records.is-routing th:last-child{width:20%}
}
@media(min-width:621px) and (max-width:759px){
  .wl-records.is-routing :is(th,td){padding-inline:8px}
  .wl-records.is-routing th:first-child{width:13%}
  .wl-records.is-routing th:nth-child(2){width:15%}
}
@media(max-width:620px){
  .wl-records.is-routing tr{display:grid;grid-template-columns:1fr 1fr 1.2fr;align-items:center}
  .wl-records.is-routing th:nth-child(3){display:none}
  .wl-records.is-routing td:nth-child(3){grid-area:2/1/3/-1;padding-top:0}
  .wl-records.is-routing tbody tr{border-top:1px solid var(--mm-color-line)}
  .wl-records.is-routing td{border:0;min-width:0}
}
.wl-progress{margin:0}.wl-progress>div{display:flex;justify-content:space-between;gap:12px;border-block-start:1px solid var(--mm-color-line);padding:12px 0}.wl-progress dd{margin:0;overflow-wrap:anywhere}.wl-complete{color:var(--mm-color-success);background:color-mix(in srgb,currentColor 10%,transparent);padding:12px;border-radius:4px;overflow-wrap:anywhere}
.wl-bindings__quota{display:inline-flex;align-items:center;gap:.4rem;white-space:nowrap}.wl-bindings__quota .mm-input{width:5rem}
.wl-bindings{display:grid;min-width:0;gap:.65rem;margin-block:1rem}.wl-bindings__details{display:grid;gap:.5rem;text-align:start}.wl-bindings__line,.wl-bindings__actions{display:flex;align-items:center;justify-content:space-between;gap:.6rem}.wl-bindings__actions{justify-content:flex-end}.wl-bindings code{overflow-wrap:anywhere}.wl-bindings small{opacity:.78}.wl-bindings [role=alert]{color:var(--mm-danger,#bd3838)}
</style>
<style scoped>
.wl-bindings__details{gap:1rem}.wl-bindings__record{border:1px solid var(--mm-color-line);border-radius:var(--mm-radius-sm);padding:12px}.wl-bindings__record code{min-width:0;overflow-wrap:anywhere}.wl-bindings__record .wl-bindings__line{margin-top:6px}.wl-bindings__details [role=alert]{color:var(--mm-color-danger)}.wl-bindings__actions{flex-wrap:wrap}
</style>
