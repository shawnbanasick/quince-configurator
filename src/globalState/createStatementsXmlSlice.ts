interface StatementsData {
  currentStatements: string;
  numStatements: number;
  // Defined by the existing application store (in another slice).
  isStatementsXmlLoaded: boolean;
}

type SetStatementsState = (partial: Partial<StatementsData>) => void;

const createStatementsXmlSlice = (set: SetStatementsState) => ({
  currentStatements: "",
  numStatements: 0,

  // Preserve the existing setters for other callers.
  setNumStatements: (num: number) => {
    set({ numStatements: num });
  },
  setCurrentStatements: (statements: string) => {
    set({ currentStatements: statements });
  },

  // Commit the text, count, and (on import) loaded flag atomically.
  setStatementsData: (
    statements: string,
    count: number,
    imported = false,
  ) => {
    set({
      currentStatements: statements,
      numStatements: count,
      ...(imported ? { isStatementsXmlLoaded: true } : {}),
    });
  },
});

export default createStatementsXmlSlice;
