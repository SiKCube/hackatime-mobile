export interface SettingOption {
  title: string
  desc: string
  icon: string
  children?: React.ReactNode
  onclick: () => void
}
