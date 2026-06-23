export default function Marquee() {
  const items = ['Agricultural Tools','Irrigation Equipment','Harvesting Machines','Crop Protection','Land Preparation','Planting Equipment','Greenhouse Materials','Safety Equipment','Fertilizer Spreaders','Drip Irrigation','Sprinkler Systems','Power Reapers','Seedling Planters','Garden Tools','Chaff Cutters','Water Pumps']
  const doubled = [...items, ...items]
  return (
    <div className="bg-[#14532d] py-3 overflow-hidden select-none border-y border-green-800">
      <div className="flex items-center">
        <div className="flex items-center gap-0 marquee-track whitespace-nowrap">
          {doubled.map((item, i) => (
            <span key={i} className="flex items-center gap-4 px-6">
              <span className="text-green-100 text-sm font-medium tracking-wide">{item}</span>
              <span className="text-amber-400 text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
