# Hosting Setup Guide

## Step-by-Step Instructions

### Option 1: Using the Script (Easiest)

1. Open Terminal
2. Run:
   ```bash
   cd /Users/mac/Desktop/test
   ./setup-hosts.sh
   ```
3. Enter your password when prompted
4. Flush DNS:
   ```bash
   sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
   ```

### Option 2: Manual Setup

1. Open Terminal
2. Run:
   ```bash
   sudo nano /etc/hosts
   ```
3. Scroll to the bottom, add these lines:
   ```
   127.0.0.1 forms.localhost
   127.0.0.1 digest.localhost
   127.0.0.1 form.localhost
   ```
4. Save: Ctrl+O, Enter, Ctrl+X
5. Flush DNS:
   ```bash
   sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
   ```

### Verify It Worked

Run:
```bash
ping -c 1 forms.localhost
```

Should ping 127.0.0.1

## Access Your Apps

- Main: http://localhost:5174
- Forms: http://forms.localhost:5174
- Digest: http://digest.localhost:5174
- Form: http://form.localhost:5174
