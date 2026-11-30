import PillNav from './PillNav';
function Header() {
  return (
    <header className="site-header">
      <PillNav
        logo={"https://png.pngtree.com/recommend-works/png-clipart/20250321/ourmid/pngtree-green-check-mark-icon-png-image_15808519.png"}
        logoAlt="Company"
        items={[
          { label: 'Home', href: '/home' },
          { label: 'Products', href: '/products' },
          { label: 'Recipes', href: '/recipes' },
          { label: 'Gallery', href: '/gallery' },
          { label: 'Photo', href: '/photos' },
          { label: 'Cards', href: '/cards' },
          { label: 'Register', href: '/register' },
          { label: 'Login', href: '/login' }
        ]}
        activeHref="/"
        itemStyle="pill"
        hoverEffect="fill"
        indicator="dot"
        layout="split"
        surface="glass"
        size="md"
        bounce={0.3}
        stretch={0.5}
        collapse="auto"
        intro
      />
    </header>
  )
}

export default Header