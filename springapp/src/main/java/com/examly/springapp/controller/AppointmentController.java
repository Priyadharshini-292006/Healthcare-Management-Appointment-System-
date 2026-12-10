package com.examly.springapp.controller;

import com.examly.springapp.dto.AppointmentRequest;
import com.examly.springapp.dto.StatusUpdateRequest;
import com.examly.springapp.model.Appointment;
import com.examly.springapp.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

  @Autowired
  private AppointmentService appointmentService;

  @PostMapping
  public ResponseEntity<Appointment> bookAppointment(@Valid @RequestBody AppointmentRequest request) {
    Appointment appointment = new Appointment();
    appointment.setAppointmentDate(request.getAppointmentDate());
    appointment.setAppointmentTime(request.getAppointmentTime());
    appointment.setReason(request.getReason());

    Appointment created = appointmentService.bookAppointment(
        request.getPatientId(), request.getDoctorId(), appointment);
    return new ResponseEntity<>(created, HttpStatus.CREATED);
  }

  @PatchMapping("/{id}/status")
  public ResponseEntity<Appointment> updateStatus(
      @PathVariable Long id, @Valid @RequestBody StatusUpdateRequest request) {
    Appointment updated = appointmentService.updateStatus(id, request.getStatus());
    return ResponseEntity.ok(updated);
  }

  @GetMapping("/patient/{patientId}")
  public ResponseEntity<List<Appointment>> getAppointmentsByPatient(@PathVariable Long patientId) {
    return ResponseEntity.ok(appointmentService.getAppointmentsByPatient(patientId));
  }

  @GetMapping("/doctor/{doctorId}")
  public ResponseEntity<List<Appointment>> getAppointmentsByDoctor(@PathVariable Long doctorId) {
    return ResponseEntity.ok(appointmentService.getAppointmentsByDoctor(doctorId));
  }

  @GetMapping
  public ResponseEntity<List<Appointment>> getAllAppointments() {
    return ResponseEntity.ok(appointmentService.getAllAppointments());
  }

  @GetMapping("/{id}")
  public ResponseEntity<Appointment> getAppointmentById(@PathVariable Long id) {
    return ResponseEntity.ok(appointmentService.getAppointmentById(id));
  }
}

