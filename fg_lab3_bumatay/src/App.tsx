import { useState } from "react";
import Header from "./Header";
import Student from "./Student";
import Footer from "./Footer";
import Button from "./Button";

function App() {
  const [studentCount, setStudentCount] = useState(2);

  const handleAdd = () => {
    setStudentCount(studentCount + 1);
  };

  return (
    <>
      <Header />

      <Student name="Juan Manuel Marquez" course="BSIT-IDA4" />
      <Student name="Manny Pacquiao" course="BSCS-2B" />

      <p>Total Students: {studentCount}</p>

      <Button label="Add Student" onClick={handleAdd} />

      <Footer />
    </>
  );
}

export default App;
