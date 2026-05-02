export const optionsHR = {
  "İşə Qəbul Modulu (Offer Letter və Əmri)": {
    id: "module_recruitment",
    fields: [
      {
        id: "position_department",
        label: "Vəzifə və Şöbə",
        description: "İşçinin dəqiq vəzifə adı və tabe olduğu departament.",
      },
      {
        id: "salary_bonus",
        label: "Maaş və Bonuslar",
        description: "Net/Brut maaş məbləği və müavinətlər.",
      },
      {
        id: "work_schedule",
        label: "İş Qrafiki",
        description:
          "Həftəlik iş saatları (məs: 09:00-18:00) və istirahət günləri.",
      },
      {
        id: "probation_period",
        label: "Sınaq Müddəti",
        description: "Adətən 3 ay olan sınaq müddətinin qeyd edilməsi.",
      },
      {
        id: "start_date",
        label: "İşə Başlama Tarixi",
        description: "Müqavilənin qüvvəyə mindiyi gün.",
      },
      {
        id: "extra_info",
        label: "Əlavə qeydlər",
        description: "Əlavə qeydlərinizi yazın.",
      },
    ],
  },

  "İşdən Azad Etmə (Xitam Bildirişi)": {
    id: "module_termination",
    fields: [
      {
        id: "termination_clause",
        label: "Xitam Maddəsi",
        description:
          "Azərbaycan Respublikası Əmək Məcəlləsinin hansı maddəsi ilə (məsələn: 70-ci maddənin 'ç' bəndi).",
      },
      {
        id: "notice_period",
        label: "Xəbərdarlıq Müddəti",
        description:
          "İşçiyə neçə gün/həftə öncə məlumat verilməsi (və ya kompensasiya ödənilməsi).",
      },
      {
        id: "unused_vacation",
        label: "İstifadə Olunmamış Məzuniyyət",
        description:
          "İşçinin qalan məzuniyyət günlərinin sayı (avtomatik hesablana bilər).",
      },
      {
        id: "final_work_day",
        label: "Son İş Günü",
        description: "Avadanlıqların və işin təhvil verilməli olduğu tarix.",
      },
      {
        id: "extra_info",
        label: "Əlavə qeydlər",
        description: "Əlavə qeydlərinizi yazın.",
      },
    ],
  },

  "İntizam Tənbehi: Töhmət (Reprimand)": {
    id: "module_reprimand",
    fields: [
      {
        id: "reprimand_type",
        label: "Töhmətin növü",
        description: "Sadə töhmət və ya son xəbərdarlıqla şiddətli töhmət.",
      },
      {
        id: "base_document",
        label: "Əsas sənəd",
        description:
          "İşçinin təqdim etdiyi İzahatnamənin tarixi (və ya izahat verməkdən imtina aktı).",
      },
      {
        id: "internal_rule_violation",
        label: "Pozulan daxili intizam qaydalarının konkret bəndi",
        description: "Pozulan daxili intizam qaydalarının konkret bəndi.",
      },
      {
        id: "legal_reference",
        label: "Məcəllənin müvafiq maddəsinə istinad",
        description: "Məcəllənin müvafiq maddəsinə istinad.",
      },
      {
        id: "extra_info",
        label: "Əlavə qeydlər",
        description: "Əlavə qeydlərinizi yazın.",
      },
    ],
  },

  "İşdən Azad Etmə Bildirişi (Termination Notice)": {
    id: "module_termination_notice",
    fields: [
      {
        id: "legal_basis",
        label: "Xitamın hüquqi əsası",
        description:
          "Məsələn: Ştatların ixtisarı, müqavilə müddətinin bitməsi.",
      },
      {
        id: "last_work_day",
        label: "Son iş günü",
        description: "Son iş günü.",
      },
      {
        id: "compensation_vacation",
        label:
          "Kompensasiya və ya istifadə olunmamış məzuniyyət günlərinin sayı",
        description:
          "Kompensasiya və ya istifadə olunmamış məzuniyyət günlərinin sayı.",
      },
      {
        id: "handover_process",
        label: "Təhvil-təslim (handover) prosesi üçün təlimatlar",
        description: "Təhvil-təslim (handover) prosesi üçün təlimatlar.",
      },
      {
        id: "extra_info",
        label: "Əlavə qeydlər",
        description: "Əlavə qeydlərinizi yazın.",
      },
    ],
  },
};
