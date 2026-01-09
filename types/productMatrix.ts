export type MatrixAxis = {
  key: string;
  label: string;
  values: string[];
};

export type ProductMatrixState = {
  vertical: MatrixAxis;
  horizontal: MatrixAxis;
  /**
   * key format: "valueA|valueB"
   * example: "13mmx13mm|3mm"
   */
  availability: Set<string>;

  selected: {
    vertical?: string;
    horizontal?: string;
  };
};
