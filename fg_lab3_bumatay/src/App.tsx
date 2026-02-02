import { useState } from "react";
import Header from "./Header";
import Student from "./Student";
import Footer from "./Footer";
import Button from "./Button";

function App() {
  const handleSave = () => alert("Saved!");
  const handleCancel = () => alert("Cancelled!");
  const [studentCount, setStudentCount] = useState(3);

  const handleAdd = () => {
    setStudentCount(studentCount + 1);
  };
  return (
    <>
      <Header />

      <Student name="Juan Dela Cruz" course="BSIT-3A" />
      <Student name="Maria Santos" course="BSCS-2B" />
      <Student name="Pedro Garcia" course="BSIT-2B" />

      <Button label="Save" onClick={handleSave} />
      <Button label="Cancel" onClick={handleCancel} />
      <p>Total Students: {studentCount}</p>

      <Button label="Add Student" onClick={handleAdd} />


      <Footer />
    </>
  );
}

export default App;
