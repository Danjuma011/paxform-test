#!/bin/bash

# Script to add subdomain entries to /etc/hosts for Multi-PWA testing

HOSTS_FILE="/etc/hosts"
ENTRIES=(
    "# Multi-PWA Test App - localhost subdomains (for independent PWA installations)"
    "127.0.0.1 forms.localhost"
    "127.0.0.1 digest.localhost"
    "127.0.0.1 form.localhost"
)

# Check if entries already exist
if grep -q "forms.localhost\|digest.localhost\|form.localhost" "$HOSTS_FILE" 2>/dev/null; then
    echo "⚠️  Entries already exist in /etc/hosts"
    echo "Current entries:"
    grep "forms.localhost\|digest.localhost\|form.localhost" "$HOSTS_FILE"
    read -p "Do you want to add them anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Cancelled."
        exit 0
    fi
fi

# Add entries
echo "Adding entries to /etc/hosts (requires sudo password)..."
for entry in "${ENTRIES[@]}"; do
    echo "$entry" | sudo tee -a "$HOSTS_FILE" > /dev/null
done

echo "✅ Successfully added subdomain entries!"
echo ""
echo "Added entries:"
for entry in "${ENTRIES[@]}"; do
    if [[ ! $entry =~ ^# ]]; then
        echo "  $entry"
    fi
done
echo ""
echo "Next steps:"
echo "1. Flush DNS cache: sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder"
echo "2. Uninstall the Forms app you installed on localhost:5174"
echo "3. Visit each subdomain and install:"
echo "   - http://forms.localhost:5174"
echo "   - http://digest.localhost:5174"
echo "   - http://form.localhost:5174"
