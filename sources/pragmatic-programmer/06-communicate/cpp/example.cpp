#include <iostream>
#include <string>
#include <map>

// Communicate! - C++ Example
// This shows how code communicates your intent to future developers

// ============================================================================
// BAD COMMUNICATION (Cryptic)
// ============================================================================
// The writer knows what this means, but the reader has to guess.
// This is "talking," not "communicating".

int f(int d) {
    return d * 86400;
}

// What does this do? What is 86400? What does 'd' mean?
// Future developers have to spend time figuring this out.
// This is poor communication!

// ============================================================================
// PRAGMATIC COMMUNICATION (Clear)
// ============================================================================
// This communicates the *intent* and the *unit* clearly.
// It respects the reader's time and makes maintenance easier.

// Constants are named clearly so readers understand the value
const int SECONDS_PER_DAY = 86400;

/**
 * Convert a number of days into seconds.
 * 
 * @param days The number of days to convert
 * @return The equivalent number of seconds
 */
int convertDaysToSeconds(int days) {
    return days * SECONDS_PER_DAY;
}

// Now it's clear:
// - What the function does (converts days to seconds)
// - What the parameter means (days)
// - What the constant represents (seconds per day)
// - Future developers can understand and maintain this code easily

// ============================================================================
// Real-world example: Processing user data
// ============================================================================

// BAD: Cryptic code that doesn't communicate intent
bool p(std::map<std::string, int> u) {
    auto it = u.find("a");
    if (it != u.end() && it->second > 18) {
        return true;
    }
    return false;
}

// GOOD: Clear code that communicates intent
/**
 * Check if a user is eligible for premium features based on age.
 * 
 * Premium features require users to be at least 18 years old.
 * 
 * @param user A map containing user information with an "age" key
 * @return true if user is 18 or older, false otherwise
 */
bool isUserEligibleForPremiumFeatures(const std::map<std::string, int>& user) {
    const int MINIMUM_AGE_FOR_PREMIUM = 18;
    
    // Check if user map contains age key
    auto ageIt = user.find("age");
    if (ageIt == user.end()) {
        return false;  // No age information means not eligible
    }
    
    return ageIt->second >= MINIMUM_AGE_FOR_PREMIUM;
}

// The good version communicates:
// - What the function does (checks eligibility)
// - Why it exists (premium features requirement)
// - What the business rule is (18+ years old)
// - What the input format is (map with "age" key)
// - What the output means (boolean eligibility)
// - How edge cases are handled (missing age key)

int main() {
    // ============================================================================
    // Demonstration: Let's see the difference in action
    // ============================================================================
    
    std::cout << "=== Demonstrating Clear vs Cryptic Code ===\n" << std::endl;
    
    // Example 1: Converting days to seconds
    std::cout << "Example 1: Converting 5 days to seconds" << std::endl;
    std::cout << "Using cryptic function f(5): " << f(5) 
              << " seconds (what does this mean?)" << std::endl;
    std::cout << "Using clear function: " << convertDaysToSeconds(5) << " seconds" << std::endl;
    // Format with commas for readability
    int result = convertDaysToSeconds(5);
    std::cout << "  -> Clear code shows: 5 days = " << result << " seconds\n" << std::endl;
    
    // Example 2: User eligibility
    std::cout << "Example 2: Checking user eligibility for premium features" << std::endl;
    // Cryptic function uses "a" key (you have to guess what "a" means!)
    std::map<std::string, int> user1_cryptic = {{"a", 25}};
    std::map<std::string, int> user2_cryptic = {{"a", 16}};
    // Clear function uses "age" key (obvious what it means!)
    std::map<std::string, int> user1_clear = {{"age", 25}};
    std::map<std::string, int> user2_clear = {{"age", 16}};
    
    std::cout << "User 1 (age 25):" << std::endl;
    std::cout << "  Cryptic: p({\"a\": 25}) = " 
              << (p(user1_cryptic) ? "True" : "False")
              << " (what does 'a' mean? what does True mean?)" << std::endl;
    std::cout << "  Clear: isUserEligibleForPremiumFeatures({\"age\": 25}) = " 
              << (isUserEligibleForPremiumFeatures(user1_clear) ? "True" : "False") << std::endl;
    std::cout << "  -> User is eligible: " 
              << (isUserEligibleForPremiumFeatures(user1_clear) ? "True" : "False") << std::endl;
    
    std::cout << "\nUser 2 (age 16):" << std::endl;
    std::cout << "  Cryptic: p({\"a\": 16}) = " 
              << (p(user2_cryptic) ? "True" : "False")
              << " (what does 'a' mean? what does False mean?)" << std::endl;
    std::cout << "  Clear: isUserEligibleForPremiumFeatures({\"age\": 16}) = " 
              << (isUserEligibleForPremiumFeatures(user2_clear) ? "True" : "False") << std::endl;
    std::cout << "  -> User is eligible: " 
              << (isUserEligibleForPremiumFeatures(user2_clear) ? "True" : "False") << std::endl;
    
    std::cout << "\n=== Key Takeaway ===" << std::endl;
    std::cout << "Clear code communicates intent without needing comments or guessing!" << std::endl;
    std::cout << "Future developers can understand and maintain clear code much faster." << std::endl;
    
    return 0;
}

// This is the difference between "talking" and "communicating" in code!
// Clear code is self-documenting and makes maintenance much easier.
