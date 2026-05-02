import React from "react";
import HrPageWrapper from "@/components/HR/HrPageWrapper";

const Page = async ({ params, searchParams }) => {
  const sParams = await searchParams;

  return (
    <div className="px-10 py-5">
      <HrPageWrapper searchParams={sParams} />
    </div>
  );
};

export default Page;
