interface SectionHeaderProps {
  children: React.ReactNode
}

const SectionHeader = ({ children }: SectionHeaderProps) => (
  <h2 className="text-3xl uppercase tracking-wide text-gray-400">{children}</h2>
)

interface ActionButtonProps {
  children: React.ReactNode
  onClick?: () => void
  isSelected?: boolean
}

const ActionButton = ({ children, onClick, isSelected }: ActionButtonProps) => (
  <button
    onClick={onClick}
    className={`w-full text-2xl border-2 px-8 py-4 text-center transition-colors ${
      isSelected
        ? 'border-black bg-black text-white hover:bg-gray-900'
        : 'border-black hover:border-gray-400 hover:text-gray-400'
    }`}
  >
    {children}
  </button>
)

interface ButtonGroupProps {
  children: React.ReactNode
}

const ButtonGroup = ({ children }: ButtonGroupProps) => (
  <div className="flex flex-col gap-2">{children}</div>
)

interface SectionProps {
  title: string
  children: React.ReactNode
  className?: string
}

const Section = ({ title, children, className = '' }: SectionProps) => (
  <div className={`flex flex-col gap-4 ${className}`}>
    <SectionHeader>{title}</SectionHeader>
    {children}
  </div>
)

interface NavProps {
  onSelectView: (view: string) => void
  selectedView: string
}

export const Nav = ({ onSelectView, selectedView }: NavProps) => {
  const menuItems = [
    { id: 'profile', label: 'Profile', icon: '👤', description: 'View your dashboard and stats' },
    { id: 'create', label: 'Create', icon: '✨', description: 'Create new tokens' },
    { id: 'coins', label: 'All Coins', icon: '💰', description: 'Browse all available coins' },
    { id: 'mint', label: 'Mint', icon: '🎯', description: 'Mint tokens from collections' },
    { id: 'buy', label: 'Buy', icon: '🛒', description: 'Purchase tokens from secondary market' },
    { id: 'sell', label: 'Sell', icon: '💸', description: 'List your tokens for sale' },
  ]

  return (
    <div className="flex flex-col gap-4 md:gap-8 p-4 md:p-6 pb-16 md:pb-6">
      <div className="flex items-center gap-4">
        <h1 className="text-4xl md:text-7xl">Minting App</h1>
      </div>

      <Section title="Creator Client">
        <ActionButton
          isSelected={selectedView === 'create'}
          onClick={() => onSelectView('create')}
        >
          Create
        </ActionButton>
      </Section>

      <Section title="Portfolio" className="mt-4 md:mt-8">
        <ActionButton
          isSelected={selectedView === 'coins'}
          onClick={() => onSelectView('coins')}
        >
          All Coins
        </ActionButton>
      </Section>
    </div>
  )
}