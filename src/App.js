import { useEffect, useState } from "react";

export default function PaginatedMembersTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch(
          "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const members = await response.json();
        setData(members);
      } catch (err) {
        console.error("Error fetching members:", err);
        alert("Failed to fetch data");
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  // If loading or error, you can show fallback UI
  if (loading) {
    return <div>Loading data...</div>;
  }
  // optionally:
  if (error) {
    return <div>Could not load members.</div>;
  }

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = data.slice(startIndex, startIndex + rowsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Employee Data Table</h2>

      <table
        border="1"
        cellPadding="8"
        style={{
          borderCollapse: "collapse",
          width: "90%",
          margin: "20px auto",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#226834ff" }}>
            {/* Adjust columns as per the JSON data fields */}
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            {/* Add more <th> as needed depending on JSON structure */}
          </tr>
        </thead>
        <tbody>
          {currentRows.map((member) => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.role}</td>
              {/* Add more <td> to match JSON fields */}
            </tr>
          ))}
          {currentRows.length === 0 && (
            <tr>
              <td colSpan="4">No data available</td>
            </tr>
          )}
        </tbody>
      </table>

      <div style={{ marginTop: "10px"  }}>
        <button onClick={handlePrevious} disabled={currentPage === 1}>
          Previous
        </button>
        <span style={{ margin: "0 15px" }}>
          Page {currentPage} of {totalPages}
        </span>
        <button onClick={handleNext} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}



// import React, { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [employees, setEmployees] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const entriesPerPage = 10;

//   useEffect(() => {
//     fetch("https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json")
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("API error");
//         }
//         return res.json();
//       })
//       .then((data) => setEmployees(data))
//       .catch((err) => {
//         console.error("Error fetching data:", err);
//         alert("failed to fetch data");
//       });
//   }, []);

//   const totalPages = Math.ceil(employees.length / entriesPerPage);
//   const startIndex = (currentPage - 1) * entriesPerPage;
//   const currentEmployees = employees.slice(startIndex, startIndex + entriesPerPage);

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage((prev) => prev - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage((prev) => prev + 1);
//     }
//   };

//   return (
//     <div className="app">
//       <h1>Employee Directory</h1>

//       <table data-testid="employee-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {currentEmployees.map((emp) => (
//             <tr key={emp.id}>
//               <td>{emp.name}</td>
//               <td>{emp.email}</td>
//               <td>{emp.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div className="pagination">
//         <button onClick={handlePrevious}>Previous</button>
//         <span data-testid="page-number">Page {currentPage}</span>
//         <button onClick={handleNext}>Next</button>
//       </div>
//     </div>
//   );
// }

// export default App;

