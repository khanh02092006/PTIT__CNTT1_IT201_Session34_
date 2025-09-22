import type { ErrorForm, Student } from '../utils/types';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import Toolbar from '../components/Toolbar';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const StudentManagement = () => {
  const [toggle, setToggle] = useState<string>('OFF');

  const studentState = useSelector(
    (store: any) => store.student
  );

  const studentList: Student[] = studentState.filtered;

  const dispatch = useDispatch();

  const [studentForm, setStudentFormError] = useState<ErrorForm>({
    id: '',
    name: '',
    age: '',
    gender: '',
    birthday: '',
    hometown: '',
    address: '',
  });

  const [editing, setEditing] = useState<Student | null>(null);

  const checkForm = (student: Student) => {
    let flag = true;

    setStudentFormError({
      id: '',
      name: '',
      age: '',
      gender: '',
      birthday: '',
      hometown: '',
      address: '',
    });

    if (student.id === '') {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        id: 'Mã sinh viên không được để trống',
      }));
    }

    if (student.name === '') {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        name: 'Tên sinh viên không được để trống',
      }));
    }

    if (student.age === 0) {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        age: 'Tuổi không được để trống',
      }));
    }

    if ((student.birthday ?? '') === '') {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        birthday: 'Ngày sinh không được để trống',
      }));
    }

    if ((student.hometown ?? '') === '') {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        hometown: 'Nơi sinh không được để trống',
      }));
    }

    if ((student.address ?? '') === '') {
      flag = false;
      setStudentFormError((prev) => ({
        ...prev,
        address: 'Địa chỉ không được để trống',
      }));
    }

    return flag;
  };

  const handleAddStudent = (student: Student) => {
    const ok = checkForm(student);

    if (ok) {
      dispatch({
        type: 'ADD',
        payload: student,
      });

      setStudentFormError({
        id: '',
        name: '',
        age: '',
        gender: '',
        birthday: '',
        hometown: '',
        address: '',
      });

      setToggle('OFF');
    }
  };

  const handleUpdateStudent = (student: Student) => {
    const ok = checkForm(student);

    if (ok) {
      dispatch({
        type: 'EDIT',
        payload: student,
      });

      setStudentFormError({
        id: '',
        name: '',
        age: '',
        gender: '',
        birthday: '',
        hometown: '',
        address: '',
      });

      setEditing(null);
      setToggle('OFF');
    }
  };

  const handleDeleteStudent = (student: Student) => {
    const ok = confirm('Bạn có chắc chắn muốn xóa không');
    if (!ok) return;

    dispatch({
      type: 'DELETE',
      payload: { id: student.id },
    });
  };

  const handleSearch = (keyword: string) => {
    dispatch({
      type: 'SEARCH',
      payload: keyword,
    });
  };

  const isShow = (flag: string) => {
    setToggle(flag);

    if (flag === 'OFF') {
      setEditing(null);
      setStudentFormError({
        id: '',
        name: '',
        age: '',
        gender: '',
        birthday: '',
        hometown: '',
        address: '',
      });
    }
  };

  const onEditClick = (student: Student) => {
    setEditing(student);
    setToggle('ON');
  };

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar
          isShow={isShow}
          onSearch={handleSearch}
        />

        <StudentList
          students={studentList}
          onEdit={onEditClick}
          onDelete={handleDeleteStudent}
        />

        {studentList.length === 0 && (
          <div className="mt-3 text-red-600">
            không có sinh viên nào được tìm thấy
          </div>
        )}
      </div>

      <StudentForm
        toggle={toggle}
        isClose={isShow}
        onSubmit={handleAddStudent}
        onUpdate={handleUpdateStudent}
        editing={editing}
        errorForm={studentForm}
      />
    </div>
  );
};

export default StudentManagement;