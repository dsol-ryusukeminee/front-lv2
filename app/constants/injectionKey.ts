import type { InjectionKey, Ref } from 'vue'
import type { ViewMode } from '@shared/types/viewMode'

// repo listのview mode
// 文字列のtypoで意図しない挙動になることを防ぐために、定数定義
export const viewModeKey: InjectionKey<Ref<ViewMode>> = Symbol('ViewMode')
