/* ------------------------------------------------------------------
   SPECIFICATION VALUE TYPES
------------------------------------------------------------------- */

export type TwoValueSpec = {
  acf_fc_layout: "two_value";
  first_value: string;
  second_value: string;
  operator?: string;
};

export type SingleValueSpec = {
  acf_fc_layout: "single_value";
  value: string;
};

/* ------------------------------------------------------------------
   SPECIFICATION STRUCTURE
------------------------------------------------------------------- */

export type SpecificationFilter = {
  label: string;
  values: Array<TwoValueSpec | SingleValueSpec>;
};

export type SpecificationGroupItem = {
  filter: SpecificationFilter[];
};

/* ------------------------------------------------------------------
   CALCULATION SECTION TYPES
------------------------------------------------------------------- */

export type CalculationField = {
  acf_fc_layout: "filter_name";
  name: string; // e.g. "Depth"
  label: string; // e.g. "D"
  field_link: string; // e.g. "Depth X Width.first_value"
};

export type CalculationSection = {
  preview_image?: {
    url?: string;
    title?: string;
    alt?: string;
  };
  calculation?: CalculationField[];
};

/* ------------------------------------------------------------------
   PRODUCT ROOT TYPE
------------------------------------------------------------------- */

export interface ProductDetailsData {
  featured_image?: {
    url?: string;
  };

  title?: {
    rendered?: string;
  };

  acf?: {
    specifications?: {
      group_item?: SpecificationGroupItem[];
    };
    description?: string;
    profile_cut_section?: {
      settings: {
        show_or_hide: string;
      };
    };

    calculation_section?: CalculationSection;
  };
}
