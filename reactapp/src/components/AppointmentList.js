import React, { useEffect, useState } from 'react';
import {
  fetchPatients,
  fetchAllAppointments,
  fetchAppointmentsByPatient,
  updateAppointmentStatus,
} from '../utils/api';
import './AppointmentList.css';

function AppointmentList() {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [patientData, apptData] = await Promise.all([
          fetchPatients(),
          fetchAllAppointments(),
        ]);
        if (mounted) {
          setPatients(Array.isArray(patientData) ? patientData : []);
          setAppointments(Array.isArray(apptData) ? apptData : []);
        }
      } catch (err) {
        if (mounted) {
          setError(err?.response?.data?.message || err?.message || 'Unable to load data.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;

    if (!selectedPatient) {
      return () => { mounted = false; };
    }

    const loadAppointments = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchAppointmentsByPatient(selectedPatient);
        if (mounted) setAppointments(Array.isArray(data) ? data : []);
      } catch (err) {
        if (mounted) {
          setAppointments([]);
          setError(err?.response?.data?.message || err?.message || 'Unable to load appointments.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadAppointments();
    return () => { mounted = false; };
  }, [selectedPatient]);

  const handleStatusUpdate = async (
    appointmentId,
    status
  ) => {
    try {
      setError('');

      await updateAppointmentStatus(
        appointmentId,
        status
      );

      setAppointments((current) =>
        current.map((appointment) =>
          appointment.id === appointmentId
            ? { ...appointment, status }
            : appointment
        )
      );
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Unable to update appointment status.'
      );
    }
  };
  const getPatientName = (appointment) => {
    if (
      appointment.patient &&
      typeof appointment.patient === 'object'
    ) {
      return appointment.patient.name || '-';
    }

    const patient = patients.find(
      (item) =>
        String(item.id) ===
        String(appointment.patient)
    );

    return (
      patient?.name ||
      appointment.patient ||
      '-'
    );
  };

  const getDoctorName = (appointment) => {
    if (
      appointment.doctor &&
      typeof appointment.doctor === 'object'
    ) {
      return appointment.doctor.name || '-';
    }

    return appointment.doctor || '-';
  };
  const filteredAppointments = appointments.filter(
    (appointment) =>
      !selectedStatus ||
      appointment.status === selectedStatus
  );

  return (
    <section className="list-container">
      <h2>Appointments</h2>

      <div className="filters-row">
        <label htmlFor="patient-filter">
          Patient

          <select
            id="patient-filter"
            data-testid="patient-filter"
            value={selectedPatient}
            onChange={(event) =>
              setSelectedPatient(event.target.value)
            }
          >
            <option value="">
              Select Patient
            </option>
            {patients.map((patient) => (
              <option
                key={patient.id}
                value={patient.id}
              >
                {patient.name}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="status-filter">
          Status

          <select
            id="status-filter"
            data-testid="status-filter"
            value={selectedStatus}
            onChange={(event) =>
              setSelectedStatus(event.target.value)
            }
          >
            <option value="">All</option>
            <option value="REQUESTED">
              Requested
            </option>
            <option value="APPROVED">
              Approved
            </option>
            <option value="REJECTED">
              Rejected
            </option>
            <option value="COMPLETED">
              Completed
            </option>
          </select>
        </label>
      </div>
      {error && (
        <div
          className="error-message"
          role="alert"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading">
          Loading appointments...
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="appointments-table">
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Patient Name</th>
                <th>Doctor Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="empty-state"
                    data-testid="no-appointments"
                  >
                    No appointments found.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map(
                  (appointment) => (
                    <tr key={appointment.id}>
                      <td>{appointment.id}</td>

                      <td>
                        {getPatientName(appointment)}
                      </td>

                      <td>
                        {getDoctorName(appointment)}
                      </td>

                      <td>
                        {appointment.appointmentDate}
                      </td>

                      <td>
                        {appointment.appointmentTime}
                      </td>

                      <td
                        data-testid={`reason-cell-${appointment.id}`}
                      >
                        {appointment.reason}
                      </td>

                      <td
                        data-testid={`status-cell-${appointment.id}`}
                      >
                        <span
                          className={`status status-${String(
                            appointment.status || ''
                          ).toLowerCase()}`}
                        >
                          {appointment.status}
                        </span>
                      </td>

                      <td>
                        {appointment.status ===
                          'REQUESTED' && (
                          <div className="action-buttons">
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusUpdate(
                                  appointment.id,
                                  'APPROVED'
                                )
                              }
                            >
                              Approve
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleStatusUpdate(
                                  appointment.id,
                                  'REJECTED'
                                )
                              }
                            >
                              Reject
                            </button>
                          </div>
                        )}

                        {appointment.status ===
                          'APPROVED' && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusUpdate(
                                appointment.id,
                                'COMPLETED'
                              )
                            }
                          >
                            Complete
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default AppointmentList;
