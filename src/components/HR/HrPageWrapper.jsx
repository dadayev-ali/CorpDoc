import React from "react";
import { optionsHR } from "@/data/optionsHR";
import HrPageSelect from "../common/HrPageSelect";
import HrForm from "./HrForm";

function HrPageWrapper({ searchParams }) {
  const currentModule = searchParams.module;

  const getModuleById = (data, id) => {
    return Object.entries(data).find(([_, value]) => value.id === id);
  };

  const getModuleTitle = (data, id) => {
    const found = getModuleById(data, id);
    return found ? found[0] : null;
  };

  const getModuleFields = (data, id) => {
    const found = getModuleById(data, id);
    return found ? found[1].fields : [];
  };

  const title = getModuleTitle(optionsHR, currentModule);
  const fields = getModuleFields(optionsHR, currentModule);

  return (
    <div className="px-6 pt-5 pb-10 max-w-7xl mx-auto">
      <div className="flex flex-col  gap-6 items-start">
        <div className="w-full md:w-1/3 lg:w-1/4 space-y-4  top-10">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">
              Müvafiq modulu seçin:
            </label>
            <HrPageSelect />
          </div>

          {!currentModule && (
            <p className="text-xs text-gray-400">
              Zəhmət olmasa, məlumatları görmək üçün siyahıdan seçim edin.
            </p>
          )}
        </div>

        <div className="flex-1 w-full">
          {currentModule ? (
            <div
              className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500"
              key={currentModule}
            >
              {/* bashliq hissesi */}
              <div className="border-b pb-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                <p className="text-sm text-gray-500 italic">
                  Modul üzrə sahələr
                </p>
              </div>
              <HrForm fields={fields} title={title} />
              {/* <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {fields.map((field) => (
                  <div
                    key={field.id}
                    className="py-3 px-4 border border-gray-100 rounded-lg bg-white shadow-sm hover:border-blue-200 hover:shadow-md transition-all"
                  >
                    <span className="block font-bold text-gray-900 text-sm mb-1">
                      {field.label}
                    </span>
                    <p className="text-xs text-gray-500 leading-normal">
                      {field.description || "Təsvir daxil edilməyib."}
                    </p>
                  </div>
                ))}
              </div> */}
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-100 rounded-2xl text-gray-400 text-sm bg-gray-50/30">
              Məlumatlar burada görünəcək.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HrPageWrapper;
