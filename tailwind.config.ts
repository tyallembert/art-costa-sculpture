const { fontFamily } = require("tailwindcss/defaultTheme")

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "media",
  content: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
  theme: {
  	container: {
  		center: 'true',
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		fontFamily: {
  			sans: ["var(--font-sans)", ...fontFamily.sans]
  		},
  		keyframes: {
  			'nav-down': {
  				from: {
  					transform: 'translateY(-100%)'
  				},
  				to: {
  					transform: 'translateY(0%)'
  				}
  			},
  			'nav-up': {
  				from: {
  					transform: 'translateY(0%)'
  				},
  				to: {
  					transform: 'translateY(-100%)'
  				}
  			},
			"toast-in": {
				"0%": {
					opacity: 0,
					transform: "translateY(16px) scale(0.95)",
				},
				"100%": {
					opacity: 1,
					transform: "translateY(0) scale(1)",
				},
				},
			"toast-out": {
				"0%": {
					opacity: 1,
					transform: "translateY(0) scale(1)",
				},
				"100%": {
					opacity: 0,
					transform: "translateY(16px) scale(0.95)",
				},
			},
  		},
  		animation: {
  			'nav-up': 'nav-up 300ms ease-in-out forwards',
  			'nav-down': 'nav-down 300ms ease-in-out forwards',
			"toast-in": "toast-in 0.25s ease-out forwards",
        	"toast-out": "toast-out 0.3s ease-in forwards",
  		},
		textShadow: {
        none: 'none',
        sm: '0 1px 1px rgb(0 0 0 / 0.15)',
        md: '0 2px 4px rgb(0 0 0 / 0.25)',
        lg: '0 4px 8px rgb(0 0 0 / 0.35)'
      }
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
