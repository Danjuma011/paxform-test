#!/bin/bash

# Script to add subdomain entries for a CUSTOM domain name
# Usage: ./setup-hosts-custom.sh YOURDOMAIN

if [ -z "$1" ]; then
    echo "Usage: ./setup-hosts-custom.sh YOURDOMAIN"
    echo "Example: ./setup-hosts-custom.sh myapp"
    echo "This will create: myapp.local, forms.myapp.local, etc."
    exit 1
fi

DOMAIN="$1.local"
HOSTS_FILE="/etc/hosts"

ENTRIES=(
    "# Multi-PWA Test App - $DOMAIN subdomains"
    "127.0.0.1 $DOMAIN"
    "127.0.0.1 forms.$DOMAIN"
    "127.0.0.1 digest.$DOMAIN"
    "127.0.0.1 form.$DOMAIN"
)

# Check if entries already exist
if grep -q "$DOMAIN" "$HOSTS_FILE" 2>/dev/null; then
    echo "⚠️  Entries for $DOMAIN already exist in /etc/hosts"
    echo "Current entries:"
    grep "$DOMAIN" "$HOSTS_FILE"
    read -p "Do you want to add them anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Cancelled."
        exit 0
    fi
fi

# Add entries
echo "Adding entries to /etc/hosts for $DOMAIN (requires sudo password)..."
for entry in "${ENTRIES[@]}"; do
    echo "$entry" | sudo tee -a "$HOSTS_FILE" > /dev/null
done

echo "✅ Successfully added subdomain entries for $DOMAIN!"
echo ""
echo "Added entries:"
for entry in "${ENTRIES[@]}"; do
    if [[ ! $entry =~ ^# ]]; then
        echo "  $entry"
    fi
done
echo ""
echo "Now you can access:"
echo "  - http://$DOMAIN:5174 (main app)"
echo "  - http://forms.$DOMAIN:5174 (forms app)"
echo "  - http://digest.$DOMAIN:5174 (digest app)"
echo "  - http://form.$DOMAIN:5174 (form app)"
echo ""
echo "Note: localhost entries still work too! You can use both domains."

