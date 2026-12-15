package com.examen.gestion.dto;

import jakarta.validation.constraints.NotBlank;

public record RegisterRequest(
    @NotBlank String nombre,
    @NotBlank String correo,
    @NotBlank String password
) {}
