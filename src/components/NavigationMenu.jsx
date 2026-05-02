import React from "react";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

function NavigationMenu() {
  return (
    <div className="flex flex-col text-lg">
      <div className="px-10 flex py-5">
        <Link href="/">
          <div className="font-medium ">CorpDoc</div>
        </Link>
      </div>
      <Separator />
    </div>
  );
}

export default NavigationMenu;
