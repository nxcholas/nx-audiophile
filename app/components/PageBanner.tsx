
type PageBannerProps = {
  title: 'headphones' | 'speakers' | 'earphones'
}

function PageBanner({title}: PageBannerProps) {
  return (
    <div className="w-full py-8 md:py-25 bg-nx-neutral-black text-center text-nx-neutral-white">
      <h1 className="nx-h2">{title}</h1>
    </div>
  )
}

export default PageBanner
