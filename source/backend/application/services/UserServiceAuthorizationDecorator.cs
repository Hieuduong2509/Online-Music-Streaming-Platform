using System;
using System.Security.Claims;
using System.Threading.Tasks;
using Chillify.Application.DTOs.User;
using Chillify.Application.Interfaces.Services;
using Microsoft.AspNetCore.Http;

namespace Chillify.Application.Services;
public class UserServiceAuthorizationDecorator : IUserService
{
    private readonly IUserService _inner;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public UserServiceAuthorizationDecorator(IUserService inner, IHttpContextAccessor httpContextAccessor)
    {
        _inner = inner;
        _httpContextAccessor = httpContextAccessor;
    }

    private Guid GetCurrentUserId()
    {
        var userId = _httpContextAccessor.HttpContext?
            .User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        return Guid.TryParse(userId, out var id) ? id : Guid.Empty;
    }

    private void Validate(Guid userId)
    {
        var currentUserId = GetCurrentUserId();

        if (userId == Guid.Empty)
            throw new UnauthorizedAccessException("Invalid user");

        if (userId != currentUserId)
            throw new UnauthorizedAccessException("Access denied");
    }

    public async Task<UserProfileResponseDto> GetProfileAsync(Guid userId)
    {
        Validate(userId);
        return await _inner.GetProfileAsync(userId);
    }

    public async Task<UserProfileResponseDto> UpdateProfileAsync(Guid userId, UpdateProfileRequestDto request)
    {
        Validate(userId);
        if (string.IsNullOrWhiteSpace(request.FullName))
            throw new ArgumentException("FullName is required");

        return await _inner.UpdateProfileAsync(userId, request);
    }

    public async Task<bool> ChangePasswordAsync(Guid userId, ChangePasswordRequestDto request)
    {
        Validate(userId);
        if (request.NewPassword.Length < 6)
            throw new ArgumentException("Password must be at least 6 characters");

        return await _inner.ChangePasswordAsync(userId, request);
    }
}