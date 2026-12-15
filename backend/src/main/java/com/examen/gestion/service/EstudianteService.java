package com.examen.gestion.service;

import com.examen.gestion.dto.EstudianteRequest;
import com.examen.gestion.model.Estudiante;
import com.examen.gestion.repository.EstudianteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class EstudianteService {
    private final EstudianteRepository estudianteRepository;

    public EstudianteService(EstudianteRepository estudianteRepository) {
        this.estudianteRepository = estudianteRepository;
    }

    public List<Estudiante> listar() {
        return estudianteRepository.findAll();
    }

    public Estudiante crear(EstudianteRequest request) {
        Estudiante estudiante = new Estudiante();
        actualizarDatos(estudiante, request);
        return estudianteRepository.save(estudiante);
    }

    public Estudiante actualizar(Long id, EstudianteRequest request) {
        Estudiante estudiante = buscar(id);
        actualizarDatos(estudiante, request);
        return estudianteRepository.save(estudiante);
    }

    public void eliminar(Long id) {
        Estudiante estudiante = buscar(id);
        estudianteRepository.delete(estudiante);
    }

    private Estudiante buscar(Long id) {
        return estudianteRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Estudiante no encontrado"));
    }

    private void actualizarDatos(Estudiante estudiante, EstudianteRequest request) {
        estudiante.setCodigo(request.codigo());
        estudiante.setDni(request.dni());
        estudiante.setNombres(request.nombres());
        estudiante.setApellidos(request.apellidos());
        estudiante.setCorreoElectronico(request.correoElectronico());
        estudiante.setCarreraProfesional(request.carreraProfesional());
    }
}
