package com.helpdesk.api.accounts.entities;

import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.ToString;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.CredentialsContainer;

import java.time.Instant;
import java.time.ZoneOffset;
import java.util.*;


@Getter
@EqualsAndHashCode(of = "id")
@ToString(exclude = "password")
public class AppUserDetails implements UserDetails, CredentialsContainer {

    private final UUID id;
    private final String username;
    private final String email;
    private String password;
    private final boolean enabled;
    private final boolean emailVerified;
    private final String roleName;
    private final Set<String> privileges;
    private final List<GrantedAuthority> authorities;
    private final String userGroup;
    private final Instant passwordChangedAt;

    private AppUserDetails(UUID id, String displayUsername, String email, String password,
                           boolean enabled, boolean emailVerified, String roleName,
                           Set<String> privileges, String userGroup, Instant passwordChangedAt) {
        this.id = id;
        this.username = displayUsername;
        this.email = email;
        this.password = password;
        this.enabled = enabled;
        this.emailVerified = emailVerified;
        this.roleName = roleName;
        this.privileges = Collections.unmodifiableSet(privileges);
        this.userGroup = userGroup;
        this.passwordChangedAt = passwordChangedAt;

        List<GrantedAuthority> granted = new ArrayList<>();
        if (roleName != null) {
            granted.add(new SimpleGrantedAuthority("ROLE_" + roleName.toUpperCase(Locale.ROOT)));
        }
        privileges.forEach(privilege -> granted.add(new SimpleGrantedAuthority(privilege)));
        this.authorities = Collections.unmodifiableList(granted);
    }

    public static AppUserDetails from(User user) {
        Role role = user.getRole();
        boolean roleActive = role != null && !Boolean.TRUE.equals(role.getIsDeleted());

        Set<String> privileges = new TreeSet<>();
        if (roleActive && role.getPrivileges() != null) {
            role.getPrivileges().stream()
                    .filter(privilege -> !Boolean.TRUE.equals(privilege.getIsDeleted()))
                    .map(Privilege::toAuthority)
                    .forEach(privileges::add);
        }

        Instant pwdChanged = user.getPasswordChangedAt() == null
                ? null
                : user.getPasswordChangedAt().toInstant(ZoneOffset.UTC);

        return new AppUserDetails(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getPassword(),
                !Boolean.TRUE.equals(user.getIsDeleted()),
                Boolean.TRUE.equals(user.getEmailVerified()),
                roleActive ? role.getName() : null,
                privileges,
                user.getUserGroup().getName(),
                pwdChanged
        );
    }

    @Override
    public String getUsername() {
        return email; // Login identifier
    }

    @Override
    public void eraseCredentials() {
        this.password = null;
    }

}
