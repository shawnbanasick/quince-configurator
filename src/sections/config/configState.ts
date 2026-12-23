// Only the store fields these components use (from createConfigXmlSlice.js).
export interface ConfigState {
  studyTitle: string;
  setStudyTitle: (title: string) => void;
  emailAddress: string;
  setEmailAddress: (email: string) => void;
  baserowToken: string;
  setBaserowToken: (token: string) => void;
  baserowDatabaseIdNumber: string;
  setBaserowDatabaseIdNumber: (id: string) => void;
  preventMobileAccess: boolean;
  setPreventMobileAccess: (value: boolean) => void;
}
