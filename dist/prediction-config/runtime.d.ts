import { Component, InjectionKey, Ref } from 'vue';
import { PredictionConfiguration, PredictionGameType, PlatformSettingsCommand } from './platform/views/config/prediction/types';
import { Receipt } from './platform/views/prediction/submission';
import { GameplayConfig, SaveBody, SaveResult } from './agent/api/prediction/types';
import { OwnerModel, OwnerConfig, OwnerSaveBody, OwnerSaveResult } from './agent/api/prediction/owner-types';
import { SiteTargets, SiteTarget, SiteConfigRead, SiteSaveBody, SiteSaveResult } from './agent/api/prediction/site-types';
import type * as PlatformGrid from './platform/views/grid/config/model';
import type * as AgentGrid from './agent/views/grid/config/model';
export type PredictionConfigTranslate = (key: string, values?: Record<string, string | number>) => string;
export declare function configText(translate: PredictionConfigTranslate | undefined, key: string, values?: Record<string, string | number>): string;
export interface PredictionConfigContext {
    operatorId: string;
    /** Opaque session generation, never an access token. Changes invalidate all in-flight work. */
    identityKey: string;
    permissions: string[];
    canManagePredictionConfig?: boolean;
}
export interface PlatformGridCatalog {
    sites: Array<{
        site_id: string;
        can_edit: boolean;
        can_edit_limits: boolean;
        products: Array<{
            row_count?: string;
            column_count?: string;
            symbol: string;
            enabled: boolean;
        }>;
    }>;
}
export interface AgentGridCatalog {
    sites: Array<{
        site_id: string;
        can_edit: boolean;
        can_edit_limits: boolean;
        products: Array<{
            row_count?: string;
            column_count?: string;
            symbol: string;
            enabled: boolean;
            default_enabled: boolean;
        }>;
    }>;
}
export interface PlatformConfigAdapter {
    role: 'platform';
    api: {
        predictionConfigurationList(params: {
            game_type?: PredictionGameType;
        }, signal?: AbortSignal): Promise<{
            configurations: PredictionConfiguration[];
        }>;
        predictionConfigurationDetail(params: {
            game_type: PredictionGameType;
            symbol: string;
        }, signal?: AbortSignal): Promise<{
            configuration: PredictionConfiguration;
        }>;
        predictionConfigurationSave(body: PlatformSettingsCommand): Promise<{
            configuration: PredictionConfiguration;
            receipt: Receipt;
        }>;
        symbols(signal?: AbortSignal): Promise<string[]>;
    };
    grid: {
        globalTemplate?: {
            catalog(signal?: AbortSignal): Promise<{
                products: Array<{
                    symbol: string;
                    configured: boolean;
                    enabled?: boolean;
                    availability_version?: string;
                }>;
            }>;
            detail(symbol: string, signal?: AbortSignal): Promise<unknown>;
            save(command: import('./platform/views/grid/config/global-template').GlobalCommand): Promise<unknown>;
            receipt(command: import('./platform/views/grid/config/global-template').GlobalCommand): Promise<unknown>;
        };
        gridConfigSymbols(signal?: AbortSignal): Promise<string[]>;
        gridConfigCatalog(signal?: AbortSignal): Promise<PlatformGridCatalog>;
        gridConfigCreation(symbol: string, signal?: AbortSignal): Promise<unknown>;
        gridConfigSite(siteId: string, symbol: string, signal?: AbortSignal): Promise<PlatformGrid.GridSnapshot>;
        saveGridConfig(body: PlatformGrid.GridCommand): Promise<PlatformGrid.GridOperationResult>;
        gridConfigReceipt(body: PlatformGrid.GridCommand): Promise<PlatformGrid.GridOperationResult>;
    };
}
export interface AgentConfigAdapter {
    role: 'agent';
    api: {
        ownerConfigurationModel(signal?: AbortSignal): Promise<OwnerModel>;
        initializeOwnerConfigurations?(signal?: AbortSignal): Promise<{
            created: number;
        }>;
        initializeSiteConfigurations?(siteId: string, signal?: AbortSignal): Promise<{
            created: number;
        }>;
        scopedSiteConfigurations?(siteId: string, game: PredictionGameType, signal?: AbortSignal): Promise<{
            items: OwnerConfig[];
        }>;
        scopedSiteConfiguration?(siteId: string, game: PredictionGameType, symbol: string, signal?: AbortSignal): Promise<{
            configuration: OwnerConfig;
        }>;
        saveScopedSiteConfiguration?(siteId: string, body: OwnerSaveBody, signal?: AbortSignal): Promise<OwnerSaveResult>;
        ownerConfigurations(game: PredictionGameType, signal?: AbortSignal): Promise<{
            items: OwnerConfig[];
        }>;
        ownerConfiguration(game: PredictionGameType, symbol: string, signal?: AbortSignal): Promise<{
            configuration: OwnerConfig;
        }>;
        saveOwnerConfiguration(body: OwnerSaveBody, signal?: AbortSignal): Promise<OwnerSaveResult>;
        siteDirectorySymbols(signal?: AbortSignal): Promise<string[]>;
        configurations(signal?: AbortSignal, game?: PredictionGameType): Promise<{
            configurations: GameplayConfig[];
        }>;
        siteConfigurationTargets(signal?: AbortSignal): Promise<SiteTargets>;
        siteConfiguration(target: SiteTarget, signal?: AbortSignal): Promise<SiteConfigRead>;
        saveSiteConfiguration(body: SiteSaveBody, signal?: AbortSignal): Promise<SiteSaveResult>;
        configuration(symbol: string, signal?: AbortSignal): Promise<{
            configuration: GameplayConfig;
        }>;
        saveConfiguration(body: SaveBody, signal?: AbortSignal): Promise<SaveResult>;
    };
    grid: {
        initializeGridSite?(siteId: string, signal?: AbortSignal): Promise<{
            created: number;
        }>;
        initializeGridMerchant(signal?: AbortSignal): Promise<{
            created: number;
        }>;
        gridConfigSymbols(signal?: AbortSignal): Promise<string[]>;
        gridConfigCatalog(signal?: AbortSignal): Promise<AgentGridCatalog>;
        gridConfigSite(siteId: string, symbol: string, signal?: AbortSignal): Promise<AgentGrid.GridSnapshot>;
        saveGridConfig(body: AgentGrid.GridCommand): Promise<AgentGrid.GridOperationResult>;
        gridConfigReceipt(body: AgentGrid.GridCommand): Promise<AgentGrid.GridOperationResult>;
    };
}
export type PredictionConfigAdapter = PlatformConfigAdapter | AgentConfigAdapter;
export interface PredictionConfigRuntime {
    readonly context: PredictionConfigContext;
    readonly adapter: PredictionConfigAdapter;
    readonly symbolComponent: Component;
    readonly locale: string;
    translate?: PredictionConfigTranslate;
    hasTranslation?: (key: string) => boolean;
    registerBeforeLeave?: (guard: () => boolean | Promise<boolean>) => void;
}
export declare const predictionConfigRuntimeKey: InjectionKey<PredictionConfigRuntime>;
export declare function useConfigRuntime(): PredictionConfigRuntime;
export declare function usePlatformConfigRuntime(): PlatformConfigAdapter;
export declare function useAgentConfigRuntime(): AgentConfigAdapter;
export declare function useConfigUser(): {
    readonly userInfo: {
        id: string;
        can_manage_prediction_config: boolean;
    };
    readonly perms: string[];
    readonly token: string;
};
export declare function useConfigSymbol(): Component;
export declare function useConfigBeforeLeave(guard: () => boolean | Promise<boolean>): void;
export declare function useConfigLocale(): {
    locale: Ref<string>;
    t: PredictionConfigTranslate;
    te: (key: string) => boolean;
};
