import { Skeleton } from "@/app/components";

const loading = () => {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* LEFT COLUMN (3/5) */}
      <div className="flex flex-col gap-5 lg:col-span-3">
        {/* Stats row: 3 equal cells inside one bordered box */}
        <Skeleton className="grid grid-cols-3 p-4.5 divide-x rounded-lg"/> 
        {/* Chart card */}
        <Skeleton className="min-h-96 rounded-lg p-4"/>
      </div>

      {/* RIGHT COLUMN (2/5) */}
      <Skeleton className="inline-block p-[100%] rounded-lg lg:col-span-2"/> 
    </div>
  );
};

export default loading;
