package com.examen.gestion.dto;

import jakarta.validation.constraints.NotBlank;

public record EstudianteRequest(
    @NotBlank String codigo,
    @NotBlank String dni,
    @NotBlank String nombres,
    @NotBlank String apellidos,
    @NotBlank String correoElectronico,
    @NotBlank String carreraProfesional
) {}
