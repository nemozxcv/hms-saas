"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { HmsIcon } from "@/components/hms/hms-icons";
import styles from "./hms.module.css";

type Patient = {
  id: string;
  name: string;
  initials: string;
  phone: string;
  age: number;
  gender: string;
  lastVisit: string;
  doctor: string;
  status: "Active" | "Follow-up";
};

const STORAGE_KEY = "northstar-hms-demo-patients-v1";
const samplePatients: Patient[] = [
  { id: "NS-2840", name: "Aarav Sharma", initials: "AS", phone: "+91 98765 43210", age: 34, gender: "Male", lastVisit: "14 Dec 2026", doctor: "Dr. Meera Kapoor", status: "Active" },
  { id: "NS-2839", name: "Ananya Verma", initials: "AV", phone: "+91 98765 12340", age: 28, gender: "Female", lastVisit: "14 Dec 2026", doctor: "Dr. Rohan Mehta", status: "Follow-up" },
  { id: "NS-2838", name: "Vihaan Gupta", initials: "VG", phone: "+91 98111 23456", age: 46, gender: "Male", lastVisit: "13 Dec 2026", doctor: "Dr. Meera Kapoor", status: "Active" },
  { id: "NS-2837", name: "Diya Malhotra", initials: "DM", phone: "+91 98990 11223", age: 52, gender: "Female", lastVisit: "12 Dec 2026", doctor: "Dr. Arjun Rao", status: "Active" },
  { id: "NS-2836", name: "Ishita Singh", initials: "IS", phone: "+91 98100 22334", age: 24, gender: "Female", lastVisit: "12 Dec 2026", doctor: "Dr. Rohan Mehta", status: "Follow-up" },
  { id: "NS-2835", name: "Kabir Khanna", initials: "KK", phone: "+91 98710 45678", age: 61, gender: "Male", lastVisit: "10 Dec 2026", doctor: "Dr. Meera Kapoor", status: "Active" },
];

const emptyForm = { name: "", phone: "", age: "", gender: "Female", doctor: "Dr. Meera Kapoor" };

export function PatientsView() {
  const [patients, setPatients] = useState<Patient[]>(samplePatients);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setPatients(JSON.parse(stored) as Patient[]);
    } catch {
      setPatients(samplePatients);
    }
  }, []);

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return patients;
    return patients.filter((patient) =>
      [patient.id, patient.name, patient.phone, patient.doctor].some((field) => field.toLowerCase().includes(value))
    );
  }, [patients, query]);

  function savePatient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextId = `NS-${2840 + patients.length + 1}`;
    const name = form.name.trim();
    const patient: Patient = {
      id: nextId,
      name,
      initials: name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase(),
      phone: form.phone.trim(),
      age: Number(form.age),
      gender: form.gender,
      lastVisit: "Today",
      doctor: form.doctor,
      status: "Active",
    };
    const next = [patient, ...patients];
    setPatients(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setNotice("Patient added for this session, but browser storage is unavailable.");
    }
    setForm(emptyForm);
    setShowForm(false);
    setNotice(`${patient.name} was added to the local demo directory.`);
  }

  function exportCsv() {
    const rows = [
      ["Patient ID", "Name", "Phone", "Age", "Gender", "Last Visit", "Doctor", "Status"],
      ...filtered.map((patient) => [patient.id, patient.name, patient.phone, String(patient.age), patient.gender, patient.lastVisit, patient.doctor, patient.status]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "northstar-demo-patients.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={styles.pageStack}>
      <div className={styles.pageHeadingRow}>
        <div><div className={styles.eyebrow}>CARE MANAGEMENT</div><h1 className={styles.pageTitle}>Patients</h1><p className={styles.pageSubtitle}>Manage patient profiles, contact details and recent visits.</p></div>
        <button className={styles.buttonPrimary} onClick={() => setShowForm(true)}><HmsIcon name="plus" size={16} /> Add patient</button>
      </div>

      <div className={styles.patientMetricStrip}>
        <div><span>Total patients</span><strong>{patients.length.toLocaleString("en-IN")}</strong></div>
        <div><span>Active patients</span><strong>{patients.filter((patient) => patient.status === "Active").length.toLocaleString("en-IN")}</strong></div>
        <div><span>Follow-ups</span><strong>{patients.filter((patient) => patient.status === "Follow-up").length.toLocaleString("en-IN")}</strong></div>
        <div className={styles.patientStripHint}><span className={styles.demoDot} /> Local demo records</div>
      </div>

      <section className={styles.panel}>
        <div className={styles.patientToolbar}>
          <div><h2>Patient directory</h2><p>{filtered.length} patient records shown</p></div>
          <div className={styles.patientTools}>
            <label className={styles.tableSearch}><HmsIcon name="search" size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patients..." /></label>
            <button className={styles.buttonSecondary} onClick={exportCsv}><HmsIcon name="download" size={15} /> Export</button>
          </div>
        </div>
        {notice && <div className={styles.inlineNotice}><HmsIcon name="check" size={15} />{notice}<button onClick={() => setNotice("")}><HmsIcon name="close" size={14} /></button></div>}
        <div className={styles.tableWrap}>
          <table className={styles.patientTable}>
            <thead><tr><th>Patient</th><th>Patient ID</th><th>Contact</th><th>Last visit</th><th>Doctor</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map((patient, index) => (
                <tr key={patient.id}>
                  <td><div className={styles.patientCell}><span className={`${styles.patientAvatar} ${styles[`avatarTone${index % 5}`]}`}>{patient.initials}</span><span><strong>{patient.name}</strong><small>{patient.age} years · {patient.gender}</small></span></div></td>
                  <td><span className={styles.patientId}>{patient.id}</span></td>
                  <td><span className={styles.tablePhone}>{patient.phone}</span></td>
                  <td>{patient.lastVisit}</td>
                  <td>{patient.doctor}</td>
                  <td><span className={`${styles.status} ${patient.status === "Active" ? styles.status_green : styles.status_amber}`}>{patient.status}</span></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6} className={styles.emptyState}>No patients match your search.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className={styles.tableFooter}><span>Showing {filtered.length} of {patients.length} local records</span><span>Sample data · Not connected to a database</span></div>
      </section>

      {showForm && (
        <div className={styles.modalBackdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowForm(false); }}>
          <div className={styles.modalCard} role="dialog" aria-modal="true" aria-labelledby="add-patient-title">
            <div className={styles.modalHeader}><div><span className={styles.eyebrow}>PATIENT REGISTRATION</span><h2 id="add-patient-title">Add new patient</h2><p>Create a sample record in this browser only.</p></div><button className={styles.iconButtonSmall} onClick={() => setShowForm(false)} aria-label="Close"><HmsIcon name="close" /></button></div>
            <form onSubmit={savePatient} className={styles.patientForm}>
              <label>Full name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Enter patient name" /></label>
              <label>Mobile number<input required value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+91 98765 43210" /></label>
              <div className={styles.formTwoCol}>
                <label>Age<input required type="number" min="0" max="120" value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} placeholder="Age" /></label>
                <label>Gender<select value={form.gender} onChange={(event) => setForm({ ...form, gender: event.target.value })}><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select></label>
              </div>
              <label>Consulting doctor<select value={form.doctor} onChange={(event) => setForm({ ...form, doctor: event.target.value })}><option>Dr. Meera Kapoor</option><option>Dr. Rohan Mehta</option><option>Dr. Arjun Rao</option></select></label>
              <div className={styles.modalActions}><button type="button" className={styles.buttonSecondary} onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className={styles.buttonPrimary}><HmsIcon name="plus" size={15} /> Save patient</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
