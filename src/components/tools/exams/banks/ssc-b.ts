import type { RawMcq } from "../types";

export const SSC_B: RawMcq[] = [
  // Cybersecurity Basics — easy (7)
  ["Cybersecurity Basics", "easy", "Which of these is a malicious program that copies itself and spreads by attaching to other files?", ["Virus", "Compiler", "Browser", "Driver"], 0, "A computer virus attaches itself to host files and spreads when they are executed."],
  ["Cybersecurity Basics", "easy", "What is a firewall mainly used for?", ["Speeding up the CPU", "Blocking unauthorised network access", "Printing documents", "Cooling the computer"], 1, "A firewall filters incoming and outgoing network traffic according to security rules."],
  ["Cybersecurity Basics", "easy", "A fake email that tricks you into revealing your bank password is an example of:", ["Spooling", "Formatting", "Phishing", "Booting"], 2, "Phishing uses deceptive messages to steal sensitive information such as passwords."],
  ["Cybersecurity Basics", "easy", "Which of the following is the strongest password?", ["password123", "12345678", "yourname", "T#9qL!2vZ@"], 3, "A mix of upper and lower case letters, numbers and symbols makes a password harder to guess."],
  ["Cybersecurity Basics", "easy", "Software used to detect and remove viruses is called:", ["Antivirus", "Spreadsheet", "Firmware", "Assembler"], 0, "Antivirus software scans for, detects and removes malicious programs."],
  ["Cybersecurity Basics", "easy", "Unwanted bulk messages sent by email are commonly called:", ["Cookies", "Spam", "Patches", "Macros"], 1, "Spam refers to unsolicited bulk electronic messages."],
  ["Cybersecurity Basics", "easy", "An OTP used during online banking stands for:", ["Online Transfer Protocol", "Open Text Password", "One Time Password", "Original Transaction Process"], 2, "An OTP is a One Time Password valid for a single login or transaction."],
  // Cybersecurity Basics — medium (6)
  ["Cybersecurity Basics", "medium", "A malicious program that appears useful but secretly performs harmful actions is a:", ["Worm", "Logic gate", "Cookie", "Trojan horse"], 3, "A Trojan horse disguises itself as legitimate software to trick users into running it."],
  ["Cybersecurity Basics", "medium", "Which malware spreads across networks on its own without needing a host file?", ["Worm", "Macro virus", "Boot sector virus", "Adware"], 0, "A worm is self-replicating and propagates through networks independently."],
  ["Cybersecurity Basics", "medium", "Malware that encrypts a user's files and demands payment to restore them is called:", ["Spyware", "Ransomware", "Freeware", "Shareware"], 1, "Ransomware locks or encrypts data and demands a ransom for its release."],
  ["Cybersecurity Basics", "medium", "Software that secretly records the keys pressed by a user is a:", ["Debugger", "Defragmenter", "Keylogger", "Compressor"], 2, "A keylogger captures keystrokes to steal passwords and other data."],
  ["Cybersecurity Basics", "medium", "The padlock symbol and 'https' in a browser address bar indicate that:", ["The site is government-owned", "The site has no ads", "The site loads faster", "The connection is encrypted"], 3, "HTTPS uses SSL/TLS encryption to secure data between browser and server."],
  ["Cybersecurity Basics", "medium", "Requiring a password plus a code sent to your phone is known as:", ["Two-factor authentication", "Data mining", "Load balancing", "Packet switching"], 0, "Two-factor authentication combines two different types of verification."],
  // Cybersecurity Basics — hard (4)
  ["Cybersecurity Basics", "hard", "Flooding a server with traffic from many compromised computers to make it unavailable is a:", ["SQL injection", "DDoS attack", "Man-in-the-middle attack", "Brute-force attack"], 1, "A Distributed Denial of Service attack overwhelms a target using many sources at once."],
  ["Cybersecurity Basics", "hard", "In India, cyber crimes are primarily dealt with under which Act?", ["Copyright Act, 1957", "Telegraph Act, 1885", "Information Technology Act, 2000", "Companies Act, 2013"], 2, "The IT Act, 2000 provides the legal framework for electronic records and cyber offences in India."],
  ["Cybersecurity Basics", "hard", "Converting readable plaintext into unreadable ciphertext is called:", ["Decryption", "Compilation", "Hashing collision", "Encryption"], 3, "Encryption transforms plaintext into ciphertext so only authorised parties can read it."],
  ["Cybersecurity Basics", "hard", "An attack that exploits a software flaw unknown to the vendor, with no patch available, is a:", ["Zero-day attack", "Cold boot attack", "Dictionary attack", "Replay attack"], 0, "A zero-day exploit targets a vulnerability before the developer has released a fix."],

  // Computer Abbreviations — easy (7)
  ["Computer Abbreviations", "easy", "What is the full form of ALU?", ["Arithmetic Logic Unit", "Application Line Utility", "Automatic Load Unit", "Array Logic Unit"], 0, "ALU stands for Arithmetic Logic Unit, the part of the CPU that performs calculations and comparisons."],
  ["Computer Abbreviations", "easy", "What is the full form of USB?", ["Universal System Bus", "Universal Serial Bus", "United Serial Board", "Uniform Signal Bus"], 1, "USB stands for Universal Serial Bus, a standard for connecting peripherals."],
  ["Computer Abbreviations", "easy", "RAM stands for:", ["Read Access Memory", "Rapid Action Memory", "Random Access Memory", "Run All Memory"], 2, "RAM is Random Access Memory, the computer's main volatile working memory."],
  ["Computer Abbreviations", "easy", "In computing, the full form of PDF is:", ["Printed Data File", "Public Document Folder", "Program Data Format", "Portable Document Format"], 3, "PDF stands for Portable Document Format, developed by Adobe."],
  ["Computer Abbreviations", "easy", "What does LED stand for?", ["Light Emitting Diode", "Low Energy Display", "Liquid Electronic Device", "Light Electric Diode"], 0, "LED stands for Light Emitting Diode."],
  ["Computer Abbreviations", "easy", "ROM stands for:", ["Random Output Memory", "Read Only Memory", "Rewritable Optical Media", "Run Once Memory"], 1, "ROM is Read Only Memory, which stores permanent instructions."],
  ["Computer Abbreviations", "easy", "The full form of GB in storage size is:", ["Giga Bit", "Great Byte", "Gigabyte", "Global Byte"], 2, "GB stands for Gigabyte, roughly a billion bytes."],
  // Computer Abbreviations — medium (6)
  ["Computer Abbreviations", "medium", "What is the full form of BIOS?", ["Binary Input Output Software", "Basic Internal Operating System", "Boot Input Output Setup", "Basic Input Output System"], 3, "BIOS stands for Basic Input Output System, firmware that starts the computer."],
  ["Computer Abbreviations", "medium", "ALU, a part of the CPU, stands for:", ["Arithmetic Logic Unit", "Array Load Unit", "Automatic Logic Utility", "Advanced Logic Unit"], 0, "The Arithmetic Logic Unit performs arithmetic and logical operations."],
  ["Computer Abbreviations", "medium", "What does SMPS stand for?", ["Serial Mode Power Source", "Switched Mode Power Supply", "System Memory Power Supply", "Standard Mains Power Switch"], 1, "SMPS is the Switched Mode Power Supply that converts AC mains to DC for components."],
  ["Computer Abbreviations", "medium", "The full form of OCR is:", ["Optical Code Reader", "Online Character Recognition", "Optical Character Recognition", "Output Control Register"], 2, "OCR stands for Optical Character Recognition, converting printed text images into editable text."],
  ["Computer Abbreviations", "medium", "UPS, used to protect computers during power cuts, stands for:", ["Universal Power Source", "Unit Power Supply", "Unlimited Power System", "Uninterruptible Power Supply"], 3, "UPS stands for Uninterruptible Power Supply, providing backup power."],
  ["Computer Abbreviations", "medium", "What is the full form of HDD?", ["Hard Disk Drive", "High Density Disk", "Hybrid Data Drive", "Hard Data Device"], 0, "HDD stands for Hard Disk Drive, a magnetic storage device."],
  // Computer Abbreviations — hard (4)
  ["Computer Abbreviations", "hard", "EEPROM stands for:", ["Electronically Enabled Programmable Read Only Memory", "Electrically Erasable Programmable Read Only Memory", "Extended Erasable Program Read Only Memory", "Electrically Encoded Permanent Read Only Memory"], 1, "EEPROM is Electrically Erasable Programmable ROM, which can be erased and rewritten electrically."],
  ["Computer Abbreviations", "hard", "What is the full form of MICR, used in bank cheques?", ["Magnetic Ink Code Reader", "Machine Ink Character Recognition", "Magnetic Ink Character Recognition", "Micro Ink Character Reader"], 2, "MICR is Magnetic Ink Character Recognition, used to read cheque numbers printed in magnetic ink."],
  ["Computer Abbreviations", "hard", "In processor design, CISC stands for:", ["Central Instruction Set Computer", "Compact Integrated System Chip", "Combined Instruction Set Computing", "Complex Instruction Set Computer"], 3, "CISC stands for Complex Instruction Set Computer, as opposed to RISC."],
  ["Computer Abbreviations", "hard", "The full form of SATA, an interface for storage drives, is:", ["Serial Advanced Technology Attachment", "System Advanced Transfer Architecture", "Serial Attached Transfer Adapter", "Standard ATA Technology Attachment"], 0, "SATA stands for Serial Advanced Technology Attachment."],

  // Input and Output Devices — easy (7)
  ["Input and Output Devices", "easy", "Which device is used to point at and click items on the screen?", ["Monitor", "Mouse", "Speaker", "Printer"], 1, "A mouse is a pointing input device."],
  ["Input and Output Devices", "easy", "Which device produces a hard copy of a document?", ["Scanner", "Mouse", "Printer", "Webcam"], 2, "A printer produces a physical (hard) copy of output on paper."],
  ["Input and Output Devices", "easy", "Which of these is an output device?", ["Microphone", "Joystick", "Scanner", "Speaker"], 3, "Speakers output sound from the computer."],
  ["Input and Output Devices", "easy", "Which device is used to point and click on screen items?", ["Mouse", "Plotter", "Projector", "Modem"], 0, "A mouse is a pointing device used to select and click items."],
  ["Input and Output Devices", "easy", "Output shown on a monitor screen is called:", ["Hard copy", "Soft copy", "Back up", "Print copy"], 1, "Display output on a screen is a soft copy because it is not physical."],
  ["Input and Output Devices", "easy", "Which device converts a paper photo into a digital image?", ["Plotter", "Speaker", "Scanner", "Monitor"], 2, "A scanner captures printed images or text and converts them into digital form."],
  ["Input and Output Devices", "easy", "Which input device is commonly used for playing computer games?", ["Printer", "Plotter", "Projector", "Joystick"], 3, "A joystick is an input device widely used to control games."],
  // Input and Output Devices — medium (6)
  ["Input and Output Devices", "medium", "Which device is used to read answer sheets of objective-type exams?", ["OMR", "MICR", "Plotter", "Light pen"], 0, "An Optical Mark Reader detects pencil or pen marks on OMR sheets."],
  ["Input and Output Devices", "medium", "Which output device is best suited for printing large engineering drawings?", ["Dot matrix printer", "Plotter", "Thermal printer", "Barcode reader"], 1, "Plotters draw large, precise vector graphics such as maps and blueprints."],
  ["Input and Output Devices", "medium", "A touch screen is considered:", ["Only an input device", "Only an output device", "Both an input and output device", "A storage device"], 2, "A touch screen displays output and accepts touch input."],
  ["Input and Output Devices", "medium", "Which is an impact printer?", ["Laser printer", "Inkjet printer", "Thermal printer", "Dot matrix printer"], 3, "A dot matrix printer strikes an inked ribbon with pins, making it an impact printer."],
  ["Input and Output Devices", "medium", "A device used in supermarkets to read product codes printed as lines is a:", ["Barcode reader", "Light pen", "Track ball", "Digitizer"], 0, "A barcode reader scans the pattern of bars to identify products."],
  ["Input and Output Devices", "medium", "Monitor resolution is commonly measured in terms of:", ["Dots per minute", "Pixels", "Hertz only", "Bytes"], 1, "Resolution is expressed as the number of pixels, e.g. 1920 x 1080."],
  // Input and Output Devices — hard (4)
  ["Input and Output Devices", "hard", "Printer speed of a dot matrix printer is typically measured in:", ["PPM", "DPI", "CPS", "RPM"], 2, "Dot matrix printers are rated in characters per second (CPS)."],
  ["Input and Output Devices", "hard", "Which pen-shaped input device is used to draw directly on a CRT screen?", ["Stylus pad", "Track pad", "Digitizer puck", "Light pen"], 3, "A light pen detects light from a CRT screen to point or draw directly on it."],
  ["Input and Output Devices", "hard", "Which printer uses a drum, toner and a laser beam to form images?", ["Laser printer", "Inkjet printer", "Daisy wheel printer", "Line printer"], 0, "Laser printers use a laser to charge a drum that attracts toner onto paper."],
  ["Input and Output Devices", "hard", "Monitor refresh rate is measured in:", ["Pixels", "Hertz", "Nits", "Bits per second"], 1, "Refresh rate, measured in hertz, is how many times per second the screen redraws."],

  // Memory and Storage — easy (7)
  ["Memory and Storage", "easy", "Which memory loses its data when power is switched off?", ["Hard disk", "ROM", "RAM", "Pen drive"], 2, "RAM is volatile, so its contents are lost without power."],
  ["Memory and Storage","easy","How many bytes are there in one kilobyte (KB) in the binary convention?",["1000","512","2048","1024"],3,"In the binary convention 1 KB = 2¹⁰ = 1024 bytes."],
  ["Memory and Storage", "easy", "Which is the smallest unit of data in a computer?", ["Bit", "Byte", "Nibble", "Word"], 0, "A bit, holding 0 or 1, is the smallest unit of data."],
  ["Memory and Storage", "easy", "A pen drive is also known as a:", ["Floppy disk", "USB flash drive", "Compact disc", "Magnetic tape"], 1, "A pen drive is a portable USB flash drive."],
  ["Memory and Storage", "easy", "1 KB is equal to:", ["1000 bits", "100 bytes", "1024 bytes", "1024 bits"], 2, "In binary terms, 1 kilobyte equals 1024 bytes."],
  ["Memory and Storage", "easy", "Which of these is an optical storage device?", ["Hard disk", "Pen drive", "RAM", "DVD"], 3, "A DVD is read and written using a laser, making it optical storage."],
  ["Memory and Storage", "easy", "Which memory permanently stores the startup instructions of a computer?", ["ROM", "RAM", "Cache", "Register"], 0, "ROM is non-volatile and holds firmware needed to boot the computer."],
  // Memory and Storage — medium (6)
  ["Memory and Storage", "medium", "Which memory is the fastest among the following?", ["RAM", "CPU registers", "Hard disk", "Cache L3"], 1, "Registers inside the CPU are the fastest memory in the hierarchy."],
  ["Memory and Storage", "medium", "Where does cache memory sit in the memory hierarchy?", ["Between the hard disk and the printer", "Between RAM and the hard disk", "Between the CPU and main memory", "Between the keyboard and the CPU"], 2, "Cache sits between the CPU and RAM to hold frequently used data."],
  ["Memory and Storage", "medium", "Four bits together are called a:", ["Byte", "Word", "Block", "Nibble"], 3, "A nibble is a group of 4 bits, half a byte."],
  ["Memory and Storage", "medium", "Which storage has no moving parts and uses flash memory?", ["SSD", "HDD", "Floppy disk", "Magnetic tape"], 0, "A Solid State Drive stores data on flash chips with no moving parts."],
  ["Memory and Storage", "medium", "Which storage device accesses data only sequentially?", ["Hard disk", "Magnetic tape", "SSD", "RAM"], 1, "Magnetic tape must be read in order, so it offers sequential access."],
  ["Memory and Storage", "medium", "Which type of RAM needs to be refreshed periodically?", ["SRAM", "PROM", "DRAM", "EPROM"], 2, "DRAM stores bits in capacitors that leak, so it must be refreshed constantly."],
  // Memory and Storage — hard (4)
  ["Memory and Storage", "hard", "EPROM chips are erased by exposing them to:", ["Infrared light", "Magnetic field", "High voltage only", "Ultraviolet light"], 3, "EPROM is erased by shining ultraviolet light through a quartz window on the chip."],
  ["Memory and Storage", "hard", "Using part of the hard disk as an extension of RAM is called:", ["Virtual memory", "Cache memory", "Flash memory", "Buffer memory"], 0, "Virtual memory uses disk space to simulate additional RAM."],
  ["Memory and Storage", "hard", "1 terabyte (TB) is equal to:", ["1024 MB", "1024 GB", "1024 PB", "1000 KB"], 1, "In binary units, 1 TB equals 1024 GB."],
  ["Memory and Storage", "hard", "The time taken by a hard disk's read/write head to move to the correct track is called:", ["Rotational latency", "Transfer time", "Seek time", "Access cycle"], 2, "Seek time is the time for the head to move to the required track."],
];
