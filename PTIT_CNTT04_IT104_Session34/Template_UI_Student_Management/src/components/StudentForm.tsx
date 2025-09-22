import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from '@mui/material';
import React from 'react';
import type { Student, ErrorForm } from '../utils/types';

interface StudentFormProps {
  onSubmit: (student: Student) => void;
  onUpdate: (student: Student) => void;
  toggle: string;
  isClose: (key: string) => void;
  errorForm: ErrorForm;
  editing: Student | null;
}

type InputChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({
  onSubmit,
  onUpdate,
  toggle,
  isClose,
  errorForm,
  editing,
}) => {
  const [form, setForm] = React.useState<Student>({
    id: '',
    name: '',
    age: 18,
    gender: 'Nam',
    birthday: '',
    hometown: '',
    address: '',
  });

  React.useEffect(() => {
    if (editing) {
      setForm(editing);
    } else {
      setForm({
        id: '',
        name: '',
        age: 18,
        gender: 'Nam',
        birthday: '',
        hometown: '',
        address: '',
      });
    }
  }, [editing]);

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target as HTMLInputElement;
    setForm({
      ...form,
      [name]: name === 'age' ? Number(value) : value,
    });
  };

  const handleSubmit = () => {
    if (editing) {
      onUpdate(form);
    } else {
      onSubmit(form);
    }
  };

  const handleClose = () => {
    isClose('OFF');
  };

  return (
    <>
      {toggle === 'ON' && (
        <div className="w-1/3 p-4 border rounded-xl shadow">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold mb-4">
              Thông Tin Sinh Viên
            </h2>

            <button onClick={handleClose}>
              X
            </button>
          </div>

          <div className="flex flex-col gap-5">
            <TextField
              label="Mã sinh viên"
              name="id"
              value={form.id}
              onChange={handleChange}
              fullWidth
              error={!!errorForm.id}
              helperText={errorForm.id}
              disabled={!!editing}
            />

            <TextField
              label="Tên sinh viên"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              error={!!errorForm.name}
              helperText={errorForm.name}
            />

            <TextField
              label="Tuổi"
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              fullWidth
              error={!!errorForm.age}
              helperText={errorForm.age}
            />

            <Select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="Nam">
                Nam
              </MenuItem>
              <MenuItem value="Nữ">
                Nữ
              </MenuItem>
            </Select>

            <TextField
              type="date"
              label="Ngày sinh"
              name="birthday"
              value={form.birthday}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ shrink: true }}
              error={!!errorForm.birthday}
              helperText={errorForm.birthday}
            />

            <TextField
              label="Nơi sinh"
              name="hometown"
              value={form.hometown}
              onChange={handleChange}
              fullWidth
              error={!!errorForm.hometown}
              helperText={errorForm.hometown}
            />

            <TextField
              label="Địa chỉ"
              name="address"
              value={form.address}
              onChange={handleChange}
              fullWidth
              error={!!errorForm.address}
              helperText={errorForm.address}
            />

            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentForm;