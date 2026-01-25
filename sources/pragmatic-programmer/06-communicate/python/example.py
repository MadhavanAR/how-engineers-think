# Communicate! - Python Example
# This shows how code communicates your intent to future developers

# ============================================================================
# BAD COMMUNICATION (Cryptic)
# ============================================================================
# The writer knows what this means, but the reader has to guess.
# This is "talking," not "communicating".

def f(d):
    return d * 86400

# What does this do? What is 86400? What does 'd' mean?
# Future developers have to spend time figuring this out.
# This is poor communication!

# ============================================================================
# PRAGMATIC COMMUNICATION (Clear)
# ============================================================================
# This communicates the *intent* and the *unit* clearly.
# It respects the reader's time and makes maintenance easier.

# Constants are named clearly so readers understand the value
SECONDS_PER_DAY = 86400

def convert_days_to_seconds(days):
    """
    Convert a number of days into seconds.
    
    Args:
        days: The number of days to convert
        
    Returns:
        The equivalent number of seconds
    """
    return days * SECONDS_PER_DAY

# Now it's clear:
# - What the function does (converts days to seconds)
# - What the parameter means (days)
# - What the constant represents (seconds per day)
# - Future developers can understand and maintain this code easily

# ============================================================================
# Real-world example: Processing user data
# ============================================================================

# BAD: Cryptic code that doesn't communicate intent
def p(u):
    if u['a'] > 18:
        return True
    return False

# GOOD: Clear code that communicates intent
def is_user_eligible_for_premium_features(user):
    """
    Check if a user is eligible for premium features based on age.
    
    Premium features require users to be at least 18 years old.
    
    Args:
        user: A dictionary containing user information with an 'age' key
        
    Returns:
        True if user is 18 or older, False otherwise
    """
    MINIMUM_AGE_FOR_PREMIUM = 18
    return user['age'] >= MINIMUM_AGE_FOR_PREMIUM

# The good version communicates:
# - What the function does (checks eligibility)
# - Why it exists (premium features requirement)
# - What the business rule is (18+ years old)
# - What the input format is (dictionary with 'age' key)
# - What the output means (boolean eligibility)

# This is the difference between "talking" and "communicating" in code!

# ============================================================================
# Demonstration: Let's see the difference in action
# ============================================================================

print("=== Demonstrating Clear vs Cryptic Code ===\n")

# Example 1: Converting days to seconds
print("Example 1: Converting 5 days to seconds")
print(f"Using cryptic function f(5): {f(5)} seconds (what does this mean?)")
print(f"Using clear function: {convert_days_to_seconds(5)} seconds")
print(f"  -> Clear code shows: 5 days = {convert_days_to_seconds(5):,} seconds\n")

# Example 2: User eligibility
print("Example 2: Checking user eligibility for premium features")
# Cryptic function uses 'a' key (you have to guess what 'a' means!)
user1_cryptic = {'a': 25}
user2_cryptic = {'a': 16}
# Clear function uses 'age' key (obvious what it means!)
user1_clear = {'age': 25}
user2_clear = {'age': 16}

print(f"User 1 (age 25):")
print(f"  Cryptic: p({{'a': 25}}) = {p(user1_cryptic)} (what does 'a' mean? what does True mean?)")
print(f"  Clear: is_user_eligible_for_premium_features({{'age': 25}}) = {is_user_eligible_for_premium_features(user1_clear)}")
print(f"  -> User is eligible: {is_user_eligible_for_premium_features(user1_clear)}")

print(f"\nUser 2 (age 16):")
print(f"  Cryptic: p({{'a': 16}}) = {p(user2_cryptic)} (what does 'a' mean? what does False mean?)")
print(f"  Clear: is_user_eligible_for_premium_features({{'age': 16}}) = {is_user_eligible_for_premium_features(user2_clear)}")
print(f"  -> User is eligible: {is_user_eligible_for_premium_features(user2_clear)}")

print("\n=== Key Takeaway ===")
print("Clear code communicates intent without needing comments or guessing!")
print("Future developers can understand and maintain clear code much faster.")
