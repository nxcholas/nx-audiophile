import Navbar from "@/app/components/Navbar"


async function page({params}: any) {
  const { handle } = params;

  return (
    // this page should pull data from shopify
    <div className="w-full h-auto">
      <Navbar />
      {/* go back component here */}
      
    </div>
  )
}

export default page