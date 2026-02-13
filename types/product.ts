export type TwoValueSpec = {
  acf_fc_layout: "two_value";
  first_value: string; // e.g. "20mm"
  second_value: string; // e.g. "20mm"
  operator?: string;
};

export type SingleValueSpec = {
  acf_fc_layout: "single_value";
  value: string; // e.g. "3mm"
};

/* ------------------------------------------------------------------
   SPECIFICATION FILTER
------------------------------------------------------------------- */

export type SpecificationFilter = {
  label: string; // e.g. "Depth X Width", "Thickness"
  values: Array<TwoValueSpec | SingleValueSpec>;
};

/* ------------------------------------------------------------------
   WEIGHT STRUCTURE (PER GROUP, PER THICKNESS)
------------------------------------------------------------------- */

export type WeightByThickness = {
  thickness: {
    thickness_value: string; // e.g. "3mm"
    weight: string; // e.g. "1.4" (kg per meter)
  };
};

/* ------------------------------------------------------------------
   SPECIFICATION GROUP ITEM
   (ONE ROW = ONE VALID VARIANT SET)
------------------------------------------------------------------- */

export type SpecificationGroupItem = {
  /**
   * Filters that define this variant group
   * (Depth X Width, Thickness, Grade, etc.)
   */
  filter: SpecificationFilter[];

  /**
   * Optional weight mapping
   * Weight depends on Thickness for THIS group only
   */
  weight?: WeightByThickness[];
};

/* ------------------------------------------------------------------
   CALCULATION SECTION TYPES
------------------------------------------------------------------- */

export type CalculationFilterItem = {
  acf_fc_layout: "filter_name";
  name: string; // Variable name used in formula (e.g. "Depth")
  label: string; // UI label (e.g. "D")
  field_link: string; // Path to selected value (e.g. "Depth X Width.first_value")
};

export type CalculationOutputItem = {
  acf_fc_layout: "output_field";
  name: string; // e.g. "Total weight"
  label?: string;
  formula: string; // e.g. "WeightPerMeter × Length"
};

export type CalculationItem = CalculationFilterItem | CalculationOutputItem;

export type CalculationSection = {
  preview_image?: {
    url?: string;
    title?: string;
    alt?: string;
  };

  calculation?: CalculationItem[];
};

/* ------------------------------------------------------------------
   PRODUCT ROOT TYPE
------------------------------------------------------------------- */

export interface ProductDetailsData {
  id: number; // WP ID
  featured_image?: {
    url?: string;
    alt?: string;
    title?: string;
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
        image?: {
          url?: string;
          alt?: string;
          title?: string;
        };
      };
    };
    total_weight_section?: {
      settings: {
        show_or_hide: string;
      };
    };

    length_section?: {
      settings: {
        show_or_hide: string;
      };
    };

    single_piece_per_weight?: {
      settings: {
        show_or_hide: string;
      };
    };

    featured_image_slider_section?: {
      image: {
        url: string;
        title: string;
        alt: string;
      };
    }[];

    calculation_section?: CalculationSection;
    unit_of_measurement?: {
      choose_option: string;
    };
    material?: {
      settings: {
        show_or_hide: string;
        label: string;
        dynamic_material_label: string;
      };
    };
    brand_section?: {
      settings: {
        show_or_hide: string;
      };
    };
  };
}
