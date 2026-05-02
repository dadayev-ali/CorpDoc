"use client";

import React, { useState, useEffect } from "react";
import { optionsHR } from "@/data/optionsHR";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
} from "@/components/ui/select";

function HrPageSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [selectedKey, setSelectedKey] = useState("Seçin");

  //  Select deyishende url update olur
  const handleChange = (value) => {
    setSelectedKey(value);

    const id = optionsHR[value]?.id;

    const params = new URLSearchParams(searchParams.toString());
    params.set("module", id);

    router.replace(`${pathname}?${params.toString()}`);
  };

  //  URL den oxnub default state qur
  useEffect(() => {
    const moduleId = searchParams.get("module");

    if (moduleId) {
      const foundKey = Object.keys(optionsHR).find(
        (key) => optionsHR[key].id.toString() === moduleId,
      );

      if (foundKey) {
        setSelectedKey(foundKey);
      }
    }
  }, [searchParams]);

  return (
    <Select value={selectedKey} onValueChange={handleChange}>
      <SelectTrigger className="py-5 text-sm px-3 border cursor-pointer sm:min-w-75 border-gray-300 shadow-sm bg-white">
        <SelectValue>{selectedKey ? selectedKey : "Modul seçin"}</SelectValue>
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          {Object.entries(optionsHR).map(([title, module]) => (
            <SelectItem
              key={module.id}
              value={title}
              className="text-sm py-2 px-3 cursor-pointer"
            >
              {title}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default HrPageSelect;
