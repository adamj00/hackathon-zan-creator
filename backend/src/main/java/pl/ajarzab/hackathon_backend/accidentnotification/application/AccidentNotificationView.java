package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Builder;
import lombok.Value;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;
import pl.ajarzab.hackathon_backend.accidentnotification.application.dto.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Value
@Builder
public class AccidentNotificationView {
    Long id;
    NotificationStatus status;
    LocalDateTime createdAt;
    LocalDateTime submittedAt;
    InjuredPersonDto injuredPerson;
    BusinessInfoDto businessInfo;
    ReporterDto reporter;
    AccidentDetailsDto accidentDetails;
    ProceedingInfoDto proceeding;
    MachineInvolvedDto machine;
    List<WitnessDto> witnesses;

    public static AccidentNotificationView from(AccidentNotification notification) {
        return AccidentNotificationView.builder()
                .id(notification.getId())
                .status(notification.getStatus())
                .createdAt(notification.getCreatedAt())
                .submittedAt(notification.getSubmittedAt())
                .injuredPerson(InjuredPersonDtoMapper.fromEntity(notification.getInjuredPerson()))
                .businessInfo(BusinessInfoDtoMapper.fromEntity(notification.getBusinessInfo()))
                .reporter(ReporterDtoMapper.fromEntity(notification.getReporter()))
                .accidentDetails(AccidentDetailsDtoMapper.fromEntity(notification.getAccidentDetails()))
                .proceeding(notification.getAccidentDetails() != null ? ProceedingInfoDtoMapper.fromEntity(notification.getAccidentDetails().getProceeding()) : null)
                .machine(notification.getAccidentDetails() != null ? MachineInvolvedDtoMapper.fromEntity(notification.getAccidentDetails().getMachine()) : null)
                .witnesses(notification.getWitnesses() != null ? notification.getWitnesses().stream().map(WitnessDtoMapper::fromEntity).collect(Collectors.toList()) : null)
                .build();
    }
}
