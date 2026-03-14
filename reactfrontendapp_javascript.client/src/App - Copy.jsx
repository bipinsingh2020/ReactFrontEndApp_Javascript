import { useEffect, useState } from "react";

 function App() {
    const [CAS, setCAS] = useState([]);

    useEffect(() => {
        fetch("CAS")                    // your JSON file or API
            .then(res => res.json())
            .then(t => setCAS(t.Data)   // important: Data array
            );
    }, []);

    return (
        <div>
            <h2>CAS Records</h2>

            <table border="1" cellPadding="6">
                <thead>
                    <tr>
                        <th>CAS ref No</th>
                        <th>CAS_STATUS</th>
                        <th>CAS_OPEN_DT</th>
                        <th>CAS_CLOS_DT</th>
                        <th>CNCLSN</th>
                        <th>Attachments</th>
                        <th>Go To</th>
                    </tr>
                </thead>

                <tbody>
                    {CAS.map((c, index) => (
                        <tr key={index}>
                            <td>{c.REF_NO}</td>
                            <td>{c.CAS_STATUS}</td>
                            <td>{c.CAS_OPEN_DT}</td>
                            <td>{c.CAS_CLOS_DT}</td>
                            <td>{c.CNCLSN}</td>
                            <td>
                                {c.CAS_ATTACHMENT?.map((a, i) => (
                                    <div key={i}>
                                        {a.ATCH_NM} ({a.FILE_SIZE})
                                    </div>
                                ))}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default App;