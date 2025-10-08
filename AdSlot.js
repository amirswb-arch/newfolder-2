export default function AdSlot({ position='top' }){
  return (
    <div className="w-full my-4 flex justify-center">
      {/* AdSense placeholder: replace the content below with your AdSense code when ready */}
      <div className="w-full max-w-2xl bg-gray-100 border-dashed border-2 border-gray-200 p-3 text-center text-sm text-gray-500">
        Ad slot ({position}) — Google AdSense code goes here after approval.
      </div>
    </div>
  )
}
