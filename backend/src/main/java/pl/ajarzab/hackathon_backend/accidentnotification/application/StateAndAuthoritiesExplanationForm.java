package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AuthorityType;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.ProceedingStatus;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StateAndAuthoritiesExplanationForm {
    // Trzeźwość
    private Boolean wasIntoxicated;
    private Boolean wasUnderInfluence;
    private Boolean wasTested;
    private String whoTested;

    // Organy
    private Boolean authoritiesInvolved;
    private List<AuthorityProceedingForm> authorityProceedings;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class AuthorityProceedingForm {
        private AuthorityType authorityType;
        private String authorityName;
        private AddressForm authorityAddress;
        private String caseNumber;
        private ProceedingStatus status;
    }
}

