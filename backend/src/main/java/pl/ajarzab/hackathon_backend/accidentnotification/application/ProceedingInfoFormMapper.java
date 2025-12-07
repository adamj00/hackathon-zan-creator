package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.AuthorityType;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.ProceedingInfo;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.ProceedingStatus;

public class ProceedingInfoFormMapper {
    public static ProceedingInfo toEntity(ProceedingInfoForm form) {
        if (form == null) return null;
        return ProceedingInfo.builder()
                .authorityType(form.getAuthorityType() != null ? AuthorityType.valueOf(form.getAuthorityType()) : null)
                .authorityName(form.getAuthorityName())
                .authorityAddress(AddressFormMapper.toEntity(form.getAuthorityAddress()))
                .caseNumber(form.getCaseNumber())
                .status(form.getStatus() != null ? ProceedingStatus.valueOf(form.getStatus()) : null)
                .build();
    }
}

