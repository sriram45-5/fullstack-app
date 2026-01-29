import React, { useEffect, useState } from "react";
import API from "../services/api";

function ViewSubscribers() {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const res = await API.get("/subscribers");
        setSubscribers(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchSubscribers();
  }, []);

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Newsletter Subscribers</h2>

      {subscribers.length === 0 ? (
        <p>No subscribers yet.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Email Address</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((s) => (
              <tr key={s.id}>
                <td>{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewSubscribers;
