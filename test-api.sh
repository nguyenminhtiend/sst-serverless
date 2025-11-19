#!/bin/bash

# SST v3 Live Lambda Demo - API Testing Script
# This script tests all endpoints and demonstrates live reload capabilities

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_header() {
    echo -e "\n${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${CYAN}$1${NC}"
    echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

# Check if jq is installed
if ! command -v jq &> /dev/null; then
    print_warning "jq is not installed. Install it for pretty JSON output:"
    print_info "  macOS: brew install jq"
    print_info "  Linux: sudo apt-get install jq"
    JQ_INSTALLED=false
else
    JQ_INSTALLED=true
fi

# Get API URL from SST
print_header "🔍 Getting API Endpoint URL"

API_URL=$(sst show Api --outputs --stage dev 2>/dev/null | grep -o 'https://[^"]*' | head -1)

if [ -z "$API_URL" ]; then
    print_error "Could not get API URL. Make sure 'sst dev' is running!"
    print_info "Run in another terminal: pnpm run dev"
    exit 1
fi

print_success "API URL: $API_URL"

# Test 1: GET /hello
print_header "🧪 Test 1: GET /hello"

print_info "Testing basic greeting endpoint..."
RESPONSE=$(curl -s -w "\n%{http_code}" "$API_URL/hello")
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ]; then
    print_success "Status: $HTTP_CODE OK"
    if [ "$JQ_INSTALLED" = true ]; then
        echo "$BODY" | jq .
    else
        echo "$BODY"
    fi
else
    print_error "Status: $HTTP_CODE"
    echo "$BODY"
fi

# Test 2: POST /calculate - Addition
print_header "🧪 Test 2: POST /calculate - Addition"

print_info "Testing: 5 + 3 = ?"
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$API_URL/calculate" \
    -H "Content-Type: application/json" \
    -d '{"a": 5, "b": 3, "operation": "add"}')
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ]; then
    print_success "Status: $HTTP_CODE OK"
    if [ "$JQ_INSTALLED" = true ]; then
        RESULT=$(echo "$BODY" | jq -r '.result')
        if [ "$RESULT" = "8" ]; then
            print_success "Result: $RESULT (correct!)"
        else
            print_error "Result: $RESULT (expected 8)"
        fi
        echo "$BODY" | jq .
    else
        echo "$BODY"
    fi
else
    print_error "Status: $HTTP_CODE"
    echo "$BODY"
fi

# Test 3: POST /calculate - Multiplication
print_header "🧪 Test 3: POST /calculate - Multiplication"

print_info "Testing: 7 * 6 = ?"
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$API_URL/calculate" \
    -H "Content-Type: application/json" \
    -d '{"a": 7, "b": 6, "operation": "multiply"}')
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ]; then
    print_success "Status: $HTTP_CODE OK"
    if [ "$JQ_INSTALLED" = true ]; then
        RESULT=$(echo "$BODY" | jq -r '.result')
        if [ "$RESULT" = "42" ]; then
            print_success "Result: $RESULT (correct!)"
        else
            print_error "Result: $RESULT (expected 42)"
        fi
        echo "$BODY" | jq .
    else
        echo "$BODY"
    fi
else
    print_error "Status: $HTTP_CODE"
    echo "$BODY"
fi

# Test 4: POST /calculate - Division
print_header "🧪 Test 4: POST /calculate - Division"

print_info "Testing: 10 / 2 = ?"
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$API_URL/calculate" \
    -H "Content-Type: application/json" \
    -d '{"a": 10, "b": 2, "operation": "divide"}')
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ]; then
    print_success "Status: $HTTP_CODE OK"
    if [ "$JQ_INSTALLED" = true ]; then
        echo "$BODY" | jq .
    else
        echo "$BODY"
    fi
else
    print_error "Status: $HTTP_CODE"
    echo "$BODY"
fi

# Test 5: POST /calculate - Power
print_header "🧪 Test 5: POST /calculate - Power"

print_info "Testing: 2 ^ 8 = ?"
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$API_URL/calculate" \
    -H "Content-Type: application/json" \
    -d '{"a": 2, "b": 8, "operation": "power"}')
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ]; then
    print_success "Status: $HTTP_CODE OK"
    if [ "$JQ_INSTALLED" = true ]; then
        RESULT=$(echo "$BODY" | jq -r '.result')
        if [ "$RESULT" = "256" ]; then
            print_success "Result: $RESULT (correct!)"
        else
            print_error "Result: $RESULT (expected 256)"
        fi
        echo "$BODY" | jq .
    else
        echo "$BODY"
    fi
else
    print_error "Status: $HTTP_CODE"
    echo "$BODY"
fi

# Test 6: POST /calculate - Error case (division by zero)
print_header "🧪 Test 6: POST /calculate - Error Handling"

print_info "Testing division by zero (should fail gracefully)..."
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$API_URL/calculate" \
    -H "Content-Type: application/json" \
    -d '{"a": 10, "b": 0, "operation": "divide"}')
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "400" ]; then
    print_success "Status: $HTTP_CODE (error handled correctly)"
    if [ "$JQ_INSTALLED" = true ]; then
        echo "$BODY" | jq .
    else
        echo "$BODY"
    fi
else
    print_warning "Status: $HTTP_CODE (expected 400)"
    echo "$BODY"
fi

# Test 7: GET /random
print_header "🧪 Test 7: GET /random"

print_info "Testing random data generation..."
RESPONSE=$(curl -s -w "\n%{http_code}" "$API_URL/random")
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ]; then
    print_success "Status: $HTTP_CODE OK"
    if [ "$JQ_INSTALLED" = true ]; then
        echo "$BODY" | jq .
    else
        echo "$BODY"
    fi
else
    print_error "Status: $HTTP_CODE"
    echo "$BODY"
fi

# Test 8: Multiple random requests
print_header "🧪 Test 8: Multiple Random Requests"

print_info "Making 5 requests to see different random values..."
for i in {1..5}; do
    echo -e "\n${MAGENTA}Request $i:${NC}"
    if [ "$JQ_INSTALLED" = true ]; then
        curl -s "$API_URL/random" | jq '.random | {dice, coin, choice}'
    else
        curl -s "$API_URL/random"
    fi
done

# Summary
print_header "📊 Test Summary"

print_success "All tests completed!"
echo ""
print_info "API Endpoint: $API_URL"
print_info "Stage: dev"
print_info "Execution Mode: LOCAL (Live Lambda)"
echo ""
print_warning "💡 Live Reload Test:"
echo -e "   1. Edit ${YELLOW}functions/hello.ts${NC} and change the greeting message"
echo -e "   2. Save the file"
echo -e "   3. Run: ${CYAN}curl $API_URL/hello${NC}"
echo -e "   4. See your changes ${GREEN}instantly${NC} without redeployment!"
echo ""
print_warning "🐛 Debugging Test:"
echo -e "   1. Open ${YELLOW}functions/hello.ts${NC} in VS Code"
echo -e "   2. Set a breakpoint (click left of line number)"
echo -e "   3. Run: ${CYAN}curl $API_URL/hello${NC}"
echo -e "   4. VS Code pauses at your breakpoint - inspect variables!"
echo ""

print_header "🎉 Success!"
