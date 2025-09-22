import type { Acction, Student, StudentState } from "../../utils/types";

const seed: Student[] = [
  {
    id: "SV001",
    name: "Vũ Văn Đoàn",
    age: 20,
    gender: "Nam",
    birthday: "2005-09-02",
    hometown: "Hà Nội",
    address: "Hà Đông",
  },
  {
    id: "SV002",
    name: "Đỗ Khắc Quyền",
    age: 18,
    gender: "Nam",
    birthday: "2006-09-03",
    hometown: "Hà Nội",
    address: "Hà Đông",
  },
];

const initialState: StudentState = {
  data: seed,
  filtered: seed,
};

export const reducerStudent = (state = initialState, acction: Acction) => {
  switch (acction.type) {
    case "ADD": {
      const next = [...state.data, acction.payload as Student];
      return { data: next, filtered: next };
    }
    case "EDIT": {
      const next = state.data.map((s) =>
        s.id === acction.payload.id ? (acction.payload as Student) : s
      );
      return { data: next, filtered: next };
    }
    case "DELETE": {
      const next = state.data.filter((s) => s.id !== acction.payload.id);
      return { data: next, filtered: next };
    }
    case "SEARCH": {
      const kw = String(acction.payload || "").toLowerCase().trim();
      const filtered =
        kw === ""
          ? state.data
          : state.data.filter((s) => s.name.toLowerCase().includes(kw));
      return { data: state.data, filtered };
    }
    default:
      return state;
  }
};