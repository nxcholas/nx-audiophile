
type PageBannerProps = {
  title: 'headphones' | 'speakers' | 'earphones'
}

function PageBanner({title}: PageBannerProps) {
  return (
    <div className="w-full py-25 bg-nx-neutral-black text-center text-nx-neutral-white">
      <h2>{title}</h2>
    </div>
  )
}

export default PageBanner