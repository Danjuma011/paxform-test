#!/bin/bash

# Script to verify hosts file entries

echo "Checking /etc/hosts for boscooo.local entries..."
echo ""

if grep -q "boscooo.local" /etc/hosts 2>/dev/null; then
    echo "✅ Found entries:"
    grep "boscooo.local" /etc/hosts | grep -v "^#"
    echo ""
    echo "Testing DNS resolution..."
    
    for domain in "boscooo.local" "forms.boscooo.local" "digest.boscooo.local" "ghyr576768787.boscooo.local"; do
        if ping -c 1 -W 1000 "$domain" > /dev/null 2>&1; then
            echo "  ✅ $domain resolves correctly"
        else
            echo "  ⚠️  $domain - may need to flush DNS cache: sudo dscacheutil -flushcache"
        fi
    done
else
    echo "❌ No entries found. Run ./setup-hosts.sh to add them."
fi

