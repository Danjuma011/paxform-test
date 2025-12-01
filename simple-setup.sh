#!/bin/bash
echo "Adding entries to /etc/hosts..."
sudo sh -c 'cat >> /etc/hosts << ENDHOSTS

# Multi-PWA Test App
127.0.0.1 forms.localhost
127.0.0.1 digest.localhost
127.0.0.1 form.localhost
ENDHOSTS'
echo "Flushing DNS cache..."
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
echo "✅ Setup complete!"
echo ""
echo "Test it: ping -c 1 forms.localhost"
