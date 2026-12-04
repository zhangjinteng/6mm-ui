<template>
    <el-dialog v-model="visible" :title="guideText('title')" width="860px" class="prediction-grid-guide mm-ui" append-to-body destroy-on-close>
        <template #header><h2 class="guide-title">{{ guideText('title') }}</h2><p class="guide-subtitle">{{ guideText('subtitle') }}</p></template>
        <div class="guide-body">
            <div class="guide-metrics">
                <article><span>{{ guideText('size') }}</span><strong>10 × 10</strong><small>{{ guideText('dimensions') }}</small></article>
                <article><span>{{ guideText('columnTime') }}</span><strong>{{ guideText('twoSeconds') }}</strong><small>{{ guideText('cellWindow') }}</small></article>
                <article><span>{{ guideText('horizon') }}</span><strong>{{ guideText('twentySeconds') }}</strong><small>{{ guideText('horizonHint') }}</small></article>
                <article><span>{{ guideText('placeOrder') }}</span><strong>{{ guideText('tapCell') }}</strong><small>{{ guideText('oneOrder') }}</small></article>
            </div>
            <p class="guide-note">{{ guideText('exampleNotice') }}</p>
            <section><header><b>01</b><div><h3>{{ guideText('axesTitle') }}</h3><p>{{ guideText('axesIntro') }}</p></div></header>
                <div class="guide-columns"><article><h4>{{ guideText('xAxis') }}</h4><p>{{ guideText('xAxisDetail') }}</p></article><article><h4>{{ guideText('yAxis') }}</h4><p>{{ guideText('yAxisDetail') }}</p></article></div>
            </section>
            <section><header><b>02</b><div><h3>{{ guideText('hitTitle') }}</h3><p>{{ guideText('hitIntro') }}</p></div></header>
                <article class="guide-example"><h4>{{ guideText('example') }}</h4><p>{{ guideText('sampleOrder') }}</p><p><el-tag type="success">{{ guideText('hit') }}</el-tag> {{ guideText('priceInside') }}</p><p><el-tag type="success">{{ guideText('hit') }}</el-tag> {{ guideText('priceCrosses') }}</p><p><el-tag type="danger">{{ guideText('miss') }}</el-tag> {{ guideText('priceOutside') }}</p></article>
                <p>{{ guideText('hitWindow') }}</p>
            </section>
            <section><header><b>03</b><div><h3>{{ guideText('probabilityTitle') }}</h3><p>{{ guideText('probabilityIntro') }}</p></div></header>
                <ol><li><strong>{{ guideText('spotStep') }}</strong>{{ guideText('spotDetail') }}</li><li><strong>{{ guideText('volatilityStep') }}</strong>{{ guideText('volatilityDetail') }}</li><li><strong>{{ guideText('simulateStep') }}</strong>{{ guideText('simulateDetail') }}</li><li><strong>{{ guideText('countStep') }}</strong>{{ guideText('countDetail') }}</li></ol>
                <article class="guide-formulas"><h4>{{ guideText('formulaTitle') }} <small>{{ guideText('timeUnit') }}</small></h4>
                    <div v-for="formula in formulas" :key="formula.title"><h4>{{ formula.title }}</h4><pre>{{ formula.expression }}</pre><p>{{ formula.explanation }}</p></div>
                </article>
                <article class="guide-example"><h4>{{ guideText('workedExample') }}</h4><p>{{ guideText('stepExample') }}</p><strong>{{ guideText('sumExample') }}</strong><p>{{ guideText('complementExample') }}</p><p>{{ guideText('futureCell') }}</p></article>
                <p class="guide-note">{{ guideText('probabilityNote') }}</p>
            </section>
            <section><header><b>04</b><div><h3>{{ guideText('oddsTitle') }}</h3><p>{{ guideText('oddsIntro') }}</p></div></header>
                <div class="guide-equation">{{ guideText('oddsFormula') }}</div>
                <article class="guide-example"><p>{{ guideText('payoutExample') }}</p><p>{{ guideText('roundingExample') }}</p></article>
                <p>{{ guideText('oddsBounds') }}</p>
            </section>
            <section><header><b>05</b><div><h3>{{ guideText('consistencyTitle') }}</h3><p>{{ guideText('consistencyIntro') }}</p></div></header>
                <ul><li><strong>{{ guideText('markPrice') }}</strong> {{ guideText('markPriceDetail') }}</li><li><strong>{{ guideText('lockOrder') }}</strong> {{ guideText('lockOrderDetail') }}</li><li><strong>{{ guideText('dataGaps') }}</strong> {{ guideText('dataGapsDetail') }}</li></ul>
            </section>
        </div>
        <template #footer><div class="guide-footer"><span>{{ guideText('summary') }}</span><el-button type="primary" @click="visible = false">{{ guideText('close') }}</el-button></div></template>
    </el-dialog>
</template>
<script setup lang="ts">
import { ElDialog, ElTag, ElButton } from 'element-plus'

import { computed } from 'vue'
import { useConfigLocale } from '../../../../runtime'

const { t } = useConfigLocale()
const guideText = (key: string) => t(`predictionPages.gridConfig.guide.${key}`)

const visible = defineModel<boolean>({ default: false })
const formulas = computed(() => [
    { title: guideText('volatilityTitle'), expression: 'rₖ = ln(Pₖ ÷ Pₖ₋₁)\nσ = √[ Σ(rₖ − r̄)² ÷ (M − 1) ]', explanation: guideText('volatilityExplanation') },
    { title: guideText('levelsTitle'), expression: guideText('levelsExpression'), explanation: guideText('levelsExplanation') },
    { title: guideText('transitionTitle'), expression: 'φ(z) = e^(−z²/2) ÷ √(2π)\nwᵢⱼ = φ[(yⱼ − yᵢ) ÷ σ] × Δy ÷ σ\nTᵢⱼ = wᵢⱼ ÷ Σⱼwᵢⱼ', explanation: guideText('transitionExplanation') },
    { title: guideText('propagationTitle'), expression: guideText('propagationExpression'), explanation: guideText('propagationExplanation') },
    { title: guideText('finalProbabilityTitle'), expression: guideText('finalProbabilityExpression'), explanation: guideText('finalProbabilityExplanation') },
])
</script>
<style scoped>
.guide-title { margin:0; color:var(--el-text-color-primary); font-size:16px; font-weight:700; line-height:22px; }
.guide-subtitle { margin:4px 0 0; font-size:11px; line-height:16px; color:var(--el-text-color-secondary); }
.guide-body { color:var(--el-text-color-regular); font-size:10px; line-height:1.6; }
.guide-metrics { display:grid; gap:8px; grid-template-columns:repeat(4,minmax(0,1fr)); }
.guide-metrics article { padding:11px 12px; border:1px solid var(--el-color-primary-light-7); border-radius:8px; min-width:0; }
.guide-metrics span,.guide-metrics small { display:block; font-size:10px; color:var(--el-text-color-secondary); }
.guide-metrics strong { display:block; margin:4px 0; font-size:16px; line-height:20px; font-weight:700; color:var(--el-color-primary); }
.guide-body section { margin-top:12px; border:1px solid var(--el-border-color-lighter); border-radius:9px; overflow:hidden; }
.guide-body header { display:flex; align-items:flex-start; gap:10px; padding:12px 14px; border-bottom:1px solid var(--el-border-color-lighter); }
.guide-body header b { flex:none; display:flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:6px; color:var(--el-color-primary); background:var(--el-color-primary-light-9); font-size:12px; }
.guide-body h3 { margin:0; color:var(--el-text-color-primary); font-size:12px; font-weight:700; line-height:17.4px; }
.guide-body h4 { margin:0 0 6px; color:var(--el-text-color-primary); font-size:11px; font-weight:700; }
.guide-body p { margin:6px 0 0; font-size:10px; line-height:16px; }
.guide-body header p { margin:3px 0 0; color:var(--el-text-color-secondary); line-height:15px; }
.guide-columns { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
.guide-columns article { padding:12px 14px; }
.guide-columns article + article { border-left:1px solid var(--el-border-color-lighter); }
.guide-note, .guide-body section > p { padding:10px 12px; margin:10px 14px 12px; border-radius:6px; background:var(--el-color-primary-light-9); color:var(--el-text-color-secondary); }
.guide-body > .guide-note { margin:10px 0; }
.guide-example { margin:12px 14px; }
.guide-example:has(.el-tag) { display:grid; gap:8px; }
.guide-example:has(.el-tag) > h4 { display:none; }
.guide-example:has(.el-tag) > p { margin:0; padding:9px 12px; border:1px solid var(--el-border-color-lighter); border-radius:6px; display:flex; align-items:center; gap:8px; }
.guide-example:has(.el-tag) > p:first-of-type { background:var(--el-fill-color-light); border:0; }
.guide-example .el-tag { flex:none; min-width:52px; height:24px; border:0; border-radius:12px; font-size:10px; font-weight:650; }
.guide-body ol { counter-reset:step; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; padding:12px 14px; margin:0; list-style:none; }
.guide-body ol li { padding:10px; border:1px solid var(--el-border-color-lighter); border-radius:6px; font-size:10px; line-height:15.5px; }
.guide-body ol li::before { counter-increment:step; content:counter(step); display:block; color:var(--el-color-primary); font-weight:700; margin-bottom:6px; }
.guide-body ul { margin:0; padding:12px 14px 12px 28px; }
.guide-body ul li { margin:6px 0; }
.guide-formulas { margin:0 14px 12px; border:1px solid var(--el-border-color-lighter); border-radius:7px; overflow:hidden; }
.guide-formulas > h4 { margin:0; padding:10px 12px; background:var(--el-fill-color-light); }
.guide-formulas > div { padding:12px; border-top:1px solid var(--el-border-color-lighter); }
.guide-formulas pre { margin:8px 0; padding:10px; font-family:ui-monospace,monospace; font-size:11px; line-height:1.6; white-space:pre-wrap; overflow-wrap:anywhere; background:var(--el-fill-color-light); border-radius:5px; }
.guide-formulas small { margin-left:8px; color:var(--el-text-color-secondary); font-size:10px; font-weight:400; }
.guide-equation { margin:12px 14px; padding:12px; font-size:14px; font-weight:700; color:var(--el-color-primary); background:var(--el-color-primary-light-9); border-radius:6px; }
.guide-footer { display:flex; align-items:center; justify-content:space-between; gap:16px; }
.guide-footer span { font-size:10px; line-height:16px; color:var(--el-text-color-secondary); text-align:left; }
.guide-footer .el-button { height:36px; padding:0 16px; border-radius:6px; font-size:11px; font-weight:700; flex:none; }
@media(max-width:600px) { .guide-metrics,.guide-body ol { grid-template-columns:repeat(2,minmax(0,1fr)); } .guide-columns { grid-template-columns:1fr; } .guide-columns article + article { border-left:0; border-top:1px solid var(--el-border-color-lighter); } .guide-footer { gap:8px; } }
</style>
<style>
:root .el-overlay-dialog .el-dialog.prediction-grid-guide { max-width:calc(100vw - 32px); height:88vh; max-height:88vh; margin:6vh auto; padding:0; border-radius:12px; display:flex; flex-direction:column; font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; }
:root .el-overlay-dialog .prediction-grid-guide .el-dialog__header { flex:none; margin:0; padding:16px 20px; border-bottom:1px solid var(--el-border-color-lighter); }
:root .el-overlay-dialog .prediction-grid-guide .el-dialog__headerbtn { top:20px; right:20px; width:32px; height:32px; border:1px solid var(--el-border-color); border-radius:6px; }
:root .el-overlay-dialog .prediction-grid-guide .el-dialog__body { flex:1; min-height:0; padding:16px 20px; overflow-y:auto; }
:root .el-overlay-dialog .prediction-grid-guide .el-dialog__footer { flex:none; padding:12px 20px; border-top:1px solid var(--el-border-color-lighter); }
</style>
