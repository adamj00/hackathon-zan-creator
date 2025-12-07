package pl.ajarzab.hackathon_backend.accidentnotification.interfaces;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pl.ajarzab.hackathon_backend.accidentnotification.application.*;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.Witness;

import java.util.List;

@RestController
@RequestMapping("/api/accident-notifications")
@RequiredArgsConstructor
@Tag(name = "Accident Notifications", description = "Operacje na zgłoszeniach wypadków")
public class AccidentNotificationController {
    private final AccidentNotificationApplicationService commandService;
    private final AccidentNotificationQueryService queryService;

    // Lista / kafelki
    @Operation(summary = "Pobierz listę zgłoszeń wypadków", description = "Zwraca listę zgłoszeń dla bieżącego użytkownika")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Lista zgłoszeń wypadków")
    })
    @GetMapping
    public List<AccidentNotificationListItemView> list() {
        return queryService.listForCurrentUser();
    }

    // Szczegóły
    @Operation(summary = "Pobierz szczegóły zgłoszenia", description = "Zwraca szczegóły zgłoszenia wypadku")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Szczegóły zgłoszenia")
    })
    @GetMapping("/{id}")
    public AccidentNotificationView get(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id
    ) {
        return queryService.getById(new AccidentNotificationId(id));
    }

    // Tworzenie draftu
    @Operation(summary = "Utwórz szkic zgłoszenia", description = "Tworzy nowe zgłoszenie wypadku")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "ID nowego zgłoszenia")
    })
    @PostMapping
    public ResponseEntity<AccidentNotificationId> createDraft(
        @Parameter(description = "Dane zgłoszenia") @RequestBody CreateAccidentNotificationCommand cmd
    ) {
        AccidentNotificationId id = commandService.createDraft(cmd);
        return ResponseEntity.ok(id);
    }

    // Uzupełnianie etapowe
    @Operation(summary = "Aktualizuj poszkodowanego", description = "Aktualizuje dane poszkodowanego w zgłoszeniu")
    @PutMapping("/{id}/injured-person")
    public void updateInjuredPerson(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody InjuredPersonForm form
    ) {
        commandService.updateInjuredPerson(new UpdateInjuredPersonCommand(new AccidentNotificationId(id), form));
    }

    @Operation(summary = "Aktualizuj dane firmy", description = "Aktualizuje dane firmy w zgłoszeniu")
    @PutMapping("/{id}/business-info")
    public void updateBusinessInfo(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid BusinessInfoForm form
    ) {
        commandService.updateBusinessInfo(new UpdateBusinessInfoCommand(new AccidentNotificationId(id), form));
    }

    @Operation(summary = "Aktualizuj zgłaszającego", description = "Aktualizuje dane zgłaszającego w zgłoszeniu")
    @PutMapping("/{id}/reporter")
    public void updateReporter(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid ReporterForm form
    ) {
        commandService.updateReporter(new UpdateReporterCommand(new AccidentNotificationId(id), form));
    }

    @Operation(summary = "Aktualizuj szczegóły wypadku", description = "Aktualizuje szczegóły wypadku w zgłoszeniu")
    @PutMapping("/{id}/accident-details")
    public void updateAccidentDetails(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid AccidentDetailsForm form
    ) {
        commandService.updateAccidentDetails(new UpdateAccidentDetailsCommand(new AccidentNotificationId(id), form));
    }

    // Maszyny
    @Operation(summary = "Aktualizuj maszynę", description = "Aktualizuje dane maszyny w zgłoszeniu")
    @PutMapping("/{id}/machine")
    public void updateMachine(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid MachineInvolvedForm form
    ) {
        commandService.updateMachine(new UpdateMachineCommand(new AccidentNotificationId(id), form));
    }

    @Operation(summary = "Oznacz maszynę", description = "Oznacza maszynę jako zaangażowaną w wypadek")
    @PostMapping("/{id}/machine/mark")
    public void markMachine(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id
    ) {
        commandService.markMachine(new AccidentNotificationId(id));
    }

    // Świadkowie
    @Operation(summary = "Dodaj świadka", description = "Dodaje świadka do zgłoszenia")
    @PostMapping("/{id}/witnesses")
    public void addWitness(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid WitnessForm form
    ) {
        commandService.addWitness(new AccidentNotificationId(id), form);
    }


    @Operation(summary = "Oznacz świadka", description = "Oznacza świadka jako zaangażowanego w wypadek")
    @PostMapping("/{id}/witnesses/mark")
    public void markWitness(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id
    ) {
        commandService.markWitness(new AccidentNotificationId(id));
    }

    @Operation(summary = "Pobierz świadka", description = "Pobiera dane świadka po ID")
    @GetMapping("/{id}/witnesses/{witnessId}")
    public Witness getWitness(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @Parameter(description = "ID świadka") @PathVariable Long witnessId
    ) {
        return commandService.getWitness(new AccidentNotificationId(id), witnessId);
    }

    @Operation(summary = "Aktualizuj świadka", description = "Aktualizuje dane świadka w zgłoszeniu")
    @PutMapping("/{id}/witnesses/{witnessId}")
    public void updateWitness(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @Parameter(description = "ID świadka") @PathVariable Long witnessId,
        @RequestBody @Valid WitnessForm form
    ) {
        commandService.updateWitness(new AccidentNotificationId(id), witnessId, form);
    }

    @Operation(summary = "Usuń świadka", description = "Usuwa świadka ze zgłoszenia")
    @DeleteMapping("/{id}/witnesses/{witnessId}")
    public void removeWitness(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @Parameter(description = "ID świadka") @PathVariable Long witnessId
    ) {
        commandService.removeWitness(new AccidentNotificationId(id), witnessId);
    }

    // Postęp
    @Operation(summary = "Pobierz postęp wypełniania formularza", description = "Zwraca postęp wypełniania zgłoszenia")
    @GetMapping("/{id}/progress")
    public FormProgressView getProgress(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id
    ) {
        return queryService.getFormProgress(new AccidentNotificationId(id));
    }

    // Podsumowanie
    @Operation(summary = "Pobierz podsumowanie zgłoszenia", description = "Zwraca podsumowanie zgłoszenia wypadku")
    @GetMapping("/{id}/summary")
    public AccidentNotificationSummaryView getSummary(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id
    ) {
        return queryService.getSummary(new AccidentNotificationId(id));
    }

    // Wysłanie
    @Operation(summary = "Wyślij zgłoszenie", description = "Wysyła zgłoszenie do dalszego procesu")
    @PostMapping("/{id}/submit")
    public void submit(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody SubmitAccidentNotificationCommand cmd
    ) {
        commandService.submit(new SubmitAccidentNotificationCommand(new AccidentNotificationId(id)));
    }

    @Operation(summary = "Usuń zgłoszenie", description = "Usuwa zgłoszenie wypadku")
    @DeleteMapping("/{id}")
    public void deleteAccidentNotification(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id
    ) {
        commandService.deleteAccidentNotification(new AccidentNotificationId(id));
    }

    // Explanations endpoints
    @Operation(summary = "Pobierz wyjaśnienia", description = "Zwraca wyjaśnienia dotyczące zgłoszenia")
    @GetMapping("/{id}/explanations")
    public AccidentExplanationView getExplanations(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id
    ) {
        return queryService.getExplanation(new AccidentNotificationId(id));
    }

    @Operation(summary = "Aktualizuj wyjaśnienie: przebieg pracy", description = "Aktualizuje wyjaśnienie dotyczące przebiegu pracy i zdarzenia")
    @PutMapping("/{id}/explanations/work-and-course")
    public void updateWorkAndCourseExplanation(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid WorkAndCourseExplanationForm form
    ) {
        commandService.updateWorkAndCourseExplanation(new AccidentNotificationId(id), form);
    }

    @Operation(summary = "Aktualizuj wyjaśnienie: organizacja i BHP", description = "Aktualizuje wyjaśnienie dotyczące organizacji pracy i BHP")
    @PutMapping("/{id}/explanations/organization-and-bhp")
    public void updateOrganizationAndBhpExplanation(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid OrganizationAndBhpExplanationForm form
    ) {
        commandService.updateOrganizationAndBhpExplanation(new AccidentNotificationId(id), form);
    }

    @Operation(summary = "Aktualizuj wyjaśnienie: stan i organy", description = "Aktualizuje wyjaśnienie dotyczące stanu i organów")
    @PutMapping("/{id}/explanations/state-and-authorities")
    public void updateStateAndAuthoritiesExplanation(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid StateAndAuthoritiesExplanationForm form
    ) {
        commandService.updateStateAndAuthoritiesExplanation(new AccidentNotificationId(id), form);
    }

    @Operation(summary = "Aktualizuj wyjaśnienie: leczenie i zwolnienia", description = "Aktualizuje wyjaśnienie dotyczące leczenia i zwolnień lekarskich")
    @PutMapping("/{id}/explanations/medical-and-sick-leave")
    public void updateMedicalAndSickLeaveExplanation(
        @Parameter(description = "ID zgłoszenia") @PathVariable Long id,
        @RequestBody @Valid MedicalAndSickLeaveExplanationForm form
    ) {
        commandService.updateMedicalAndSickLeaveExplanation(new AccidentNotificationId(id), form);
    }
}
