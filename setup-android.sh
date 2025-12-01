#!/bin/bash

# Android Setup Script for AllRounder
# This script helps set up the Android development environment

echo "🚀 AllRounder Android Setup Script"
echo "===================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if running on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
    echo -e "${RED}❌ This script is designed for macOS${NC}"
    exit 1
fi

echo -e "${YELLOW}Checking prerequisites...${NC}"
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js installed: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js first.${NC}"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓ npm installed: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found. Please install npm first.${NC}"
    exit 1
fi

# Check if Android SDK is installed
if [ -d "$HOME/Library/Android/sdk" ]; then
    echo -e "${GREEN}✓ Android SDK found${NC}"
    ANDROID_SDK_INSTALLED=true
else
    echo -e "${YELLOW}⚠ Android SDK not found at $HOME/Library/Android/sdk${NC}"
    ANDROID_SDK_INSTALLED=false
fi

# Check ANDROID_HOME environment variable
if [ -z "$ANDROID_HOME" ]; then
    echo -e "${YELLOW}⚠ ANDROID_HOME not set${NC}"
    ANDROID_HOME_SET=false
else
    echo -e "${GREEN}✓ ANDROID_HOME is set: $ANDROID_HOME${NC}"
    ANDROID_HOME_SET=true
fi

echo ""
echo "===================================="
echo ""

# Setup menu
echo "What would you like to do?"
echo "1. Install dependencies"
echo "2. Setup Android environment variables"
echo "3. Check Android emulator status"
echo "4. Run app on Android"
echo "5. Install EAS CLI for building APKs"
echo "6. Full setup (all of the above)"
echo "7. Exit"
echo ""
read -p "Enter your choice (1-7): " choice

case $choice in
    1)
        echo -e "${YELLOW}Installing dependencies...${NC}"
        npm install
        echo -e "${GREEN}✓ Dependencies installed${NC}"
        ;;
    2)
        echo -e "${YELLOW}Setting up Android environment variables...${NC}"
        
        # Determine which shell config file to use
        if [ -f "$HOME/.zshrc" ]; then
            SHELL_CONFIG="$HOME/.zshrc"
        elif [ -f "$HOME/.bash_profile" ]; then
            SHELL_CONFIG="$HOME/.bash_profile"
        else
            SHELL_CONFIG="$HOME/.zshrc"
            touch "$SHELL_CONFIG"
        fi
        
        # Check if ANDROID_HOME is already in the config
        if grep -q "ANDROID_HOME" "$SHELL_CONFIG"; then
            echo -e "${YELLOW}ANDROID_HOME already configured in $SHELL_CONFIG${NC}"
        else
            echo "" >> "$SHELL_CONFIG"
            echo "# Android SDK" >> "$SHELL_CONFIG"
            echo "export ANDROID_HOME=\$HOME/Library/Android/sdk" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/emulator" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/platform-tools" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/tools" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/tools/bin" >> "$SHELL_CONFIG"
            
            echo -e "${GREEN}✓ Environment variables added to $SHELL_CONFIG${NC}"
            echo -e "${YELLOW}⚠ Please run: source $SHELL_CONFIG${NC}"
        fi
        ;;
    3)
        echo -e "${YELLOW}Checking Android emulator status...${NC}"
        
        if command -v adb &> /dev/null; then
            echo -e "${GREEN}✓ adb is available${NC}"
            echo ""
            echo "Connected devices:"
            adb devices
        else
            echo -e "${RED}✗ adb not found. Please install Android SDK and set up environment variables.${NC}"
        fi
        
        if command -v emulator &> /dev/null; then
            echo ""
            echo "Available emulators:"
            emulator -list-avds
        else
            echo -e "${RED}✗ emulator command not found. Please install Android SDK and set up environment variables.${NC}"
        fi
        ;;
    4)
        echo -e "${YELLOW}Running app on Android...${NC}"
        npm run android
        ;;
    5)
        echo -e "${YELLOW}Installing EAS CLI...${NC}"
        npm install -g eas-cli
        echo -e "${GREEN}✓ EAS CLI installed${NC}"
        echo ""
        echo "To login to EAS, run: eas login"
        echo "To build APK, run: eas build --profile development --platform android"
        ;;
    6)
        echo -e "${YELLOW}Running full setup...${NC}"
        echo ""
        
        # 1. Install dependencies
        echo -e "${YELLOW}[1/5] Installing dependencies...${NC}"
        npm install
        echo -e "${GREEN}✓ Dependencies installed${NC}"
        echo ""
        
        # 2. Setup environment variables
        echo -e "${YELLOW}[2/5] Setting up environment variables...${NC}"
        if [ -f "$HOME/.zshrc" ]; then
            SHELL_CONFIG="$HOME/.zshrc"
        elif [ -f "$HOME/.bash_profile" ]; then
            SHELL_CONFIG="$HOME/.bash_profile"
        else
            SHELL_CONFIG="$HOME/.zshrc"
            touch "$SHELL_CONFIG"
        fi
        
        if ! grep -q "ANDROID_HOME" "$SHELL_CONFIG"; then
            echo "" >> "$SHELL_CONFIG"
            echo "# Android SDK" >> "$SHELL_CONFIG"
            echo "export ANDROID_HOME=\$HOME/Library/Android/sdk" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/emulator" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/platform-tools" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/tools" >> "$SHELL_CONFIG"
            echo "export PATH=\$PATH:\$ANDROID_HOME/tools/bin" >> "$SHELL_CONFIG"
            echo -e "${GREEN}✓ Environment variables configured${NC}"
        else
            echo -e "${YELLOW}Environment variables already configured${NC}"
        fi
        echo ""
        
        # 3. Check Android setup
        echo -e "${YELLOW}[3/5] Checking Android setup...${NC}"
        if [ -d "$HOME/Library/Android/sdk" ]; then
            echo -e "${GREEN}✓ Android SDK found${NC}"
        else
            echo -e "${RED}✗ Android SDK not found. Please install Android Studio.${NC}"
            echo "Download from: https://developer.android.com/studio"
        fi
        echo ""
        
        # 4. Install EAS CLI
        echo -e "${YELLOW}[4/5] Installing EAS CLI...${NC}"
        npm install -g eas-cli
        echo -e "${GREEN}✓ EAS CLI installed${NC}"
        echo ""
        
        # 5. Summary
        echo -e "${YELLOW}[5/5] Setup Summary${NC}"
        echo "===================================="
        echo -e "${GREEN}✓ Dependencies installed${NC}"
        echo -e "${GREEN}✓ Environment variables configured${NC}"
        echo -e "${GREEN}✓ EAS CLI installed${NC}"
        echo ""
        echo "Next steps:"
        echo "1. Reload your shell: source $SHELL_CONFIG"
        echo "2. Install Android Studio if not already installed"
        echo "3. Create an Android Virtual Device (AVD) in Android Studio"
        echo "4. Run: npm run android"
        echo ""
        echo "For detailed instructions, see ANDROID_SETUP.md"
        ;;
    7)
        echo "Exiting..."
        exit 0
        ;;
    *)
        echo -e "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}Done!${NC}"
