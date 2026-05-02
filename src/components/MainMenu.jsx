import React from "react";
import Link from "next/link";
import { ExternalLinkIcon } from "lucide-react";

<ExternalLinkIcon className="size-4" />;
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";

function MainMenu() {
  return (
    <div className="flex flex-col items-align justify-center gap-5 ">
      <div className="text-4xl font-medium">Müvafiq modulu seçin:</div>
      <div className="flex w-full max-w-md flex-col gap-3">
        <Item variant="outline" className="cursor-pointer" asChild>
          <Link href="/application/HR">
            <ItemContent>
              <ItemTitle>HR / İşəgötürən Modulu</ItemTitle>
              <ItemDescription>
                HR sənədlərinin sürətli və avtomatlaşdırılmış tərtibi
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <ExternalLinkIcon className="size-4" />
            </ItemActions>
          </Link>
        </Item>
        {/* <Item variant="outline" className="cursor-pointer" asChild>
          <Link href={""}>
            <ItemContent>
              <ItemTitle>İşçi Modulu</ItemTitle>
              <ItemDescription>
                A simple item with title and description.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <ExternalLinkIcon className="size-4" />
            </ItemActions>
          </Link>
        </Item>
        <Item variant="outline" className="cursor-pointer" asChild>
          <Link href={""}>
            <ItemContent>
              <ItemTitle>Biznes / Korporativ Modul</ItemTitle>
              <ItemDescription>
                A simple item with title and description.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <ExternalLinkIcon className="size-4" />
            </ItemActions>
          </Link>
        </Item> */}
      </div>
      {/* <Link href={""}>
          <Button
            className="text-4xl p-10 cursor-pointer font-normal"
            variant="outline"
          >
            HR
          </Button>
        </Link>
        <Link href={""}>
          <Button
            className="text-4xl p-10 cursor-pointer font-normal"
            variant="outline"
          >
            İşçi
          </Button>
        </Link>
        ------------------ */}
    </div>
  );
}

export default MainMenu;
