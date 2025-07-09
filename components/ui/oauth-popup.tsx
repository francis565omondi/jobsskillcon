import { useEffect, useRef } from 'react'

interface OAuthPopupProps {
  url: string
  onClose: () => void
  onSuccess: (data: any) => void
  onError: (error: any) => void
}

export function OAuthPopup({ url, onClose, onSuccess, onError }: OAuthPopupProps) {
  const popupRef = useRef<Window | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Open popup with custom styling
    const popup = window.open(
      url,
      'skillconnect-oauth',
      'width=500,height=600,scrollbars=yes,resizable=yes,status=yes,location=yes'
    )

    if (!popup) {
      onError(new Error('Popup blocked by browser'))
      return
    }

    popupRef.current = popup

    // Apply custom styling to the popup
    const applyCustomStyling = () => {
      try {
        if (popup.document && popup.document.head) {
          const style = popup.document.createElement('style')
          style.textContent = `
            /* SkillConnect OAuth Popup Styling */
            body {
              background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%) !important;
              color: white !important;
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
              margin: 0 !important;
              padding: 1rem !important;
              min-height: 100vh !important;
              display: flex !important;
              align-items: center !important;
              justify-content: center !important;
            }

            /* Main content container */
            .oauth-content, 
            .google-oauth-container,
            [data-provider="google"],
            form,
            .VfPpkd-LgbsSe,
            .VfPpkd-Jh9lGc {
              background: white !important;
              color: #1e293b !important;
              border-radius: 1rem !important;
              padding: 2rem !important;
              margin: 1rem !important;
              box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
              border: 1px solid #e2e8f0 !important;
              max-width: 400px !important;
              width: 100% !important;
            }

            /* Input fields */
            input[type="email"],
            input[type="password"],
            input[type="text"] {
              background: white !important;
              color: #1e293b !important;
              border: 1px solid #d1d5db !important;
              border-radius: 0.75rem !important;
              padding: 0.75rem 1rem !important;
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
              font-size: 1rem !important;
              width: 100% !important;
              box-sizing: border-box !important;
            }

            input:focus {
              outline: none !important;
              border-color: #ea580c !important;
              box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1) !important;
            }

            /* Buttons */
            button,
            .VfPpkd-LgbsSe,
            .VfPpkd-Jh9lGc {
              background: #ea580c !important;
              color: white !important;
              border: none !important;
              border-radius: 0.75rem !important;
              padding: 0.75rem 1.5rem !important;
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
              font-weight: 600 !important;
              font-size: 1rem !important;
              cursor: pointer !important;
              transition: all 0.3s ease !important;
              width: 100% !important;
              margin-top: 1rem !important;
            }

            button:hover,
            .VfPpkd-LgbsSe:hover,
            .VfPpkd-Jh9lGc:hover {
              background: #c2410c !important;
              transform: translateY(-1px) !important;
              box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1) !important;
            }

            /* Google specific elements */
            .VfPpkd-vQzf8d {
              background: #ea580c !important;
              color: white !important;
            }

            .VfPpkd-vQzf8d:hover {
              background: #c2410c !important;
            }

            /* Headers and text */
            h1, h2, h3, h4, h5, h6 {
              color: #1e293b !important;
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
              font-weight: 600 !important;
            }

            p, span, div {
              color: #64748b !important;
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            }

            /* Links */
            a {
              color: #ea580c !important;
              text-decoration: none !important;
            }

            a:hover {
              color: #c2410c !important;
              text-decoration: underline !important;
            }

            /* Loading states */
            .loading {
              display: flex !important;
              align-items: center !important;
              justify-content: center !important;
              padding: 2rem !important;
            }

            .loading::after {
              content: '' !important;
              width: 2rem !important;
              height: 2rem !important;
              border: 3px solid #f3f4f6 !important;
              border-top: 3px solid #ea580c !important;
              border-radius: 50% !important;
              animation: spin 1s linear infinite !important;
            }

            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }

            /* Error states */
            .error {
              background: #fef2f2 !important;
              color: #dc2626 !important;
              border: 1px solid #fecaca !important;
              border-radius: 0.75rem !important;
              padding: 1rem !important;
              margin: 1rem 0 !important;
            }

            /* Success states */
            .success {
              background: #f0fdf4 !important;
              color: #16a34a !important;
              border: 1px solid #bbf7d0 !important;
              border-radius: 0.75rem !important;
              padding: 1rem !important;
              margin: 1rem 0 !important;
            }
          `
          popup.document.head.appendChild(style)
        }
      } catch (e) {
        console.log('Could not apply custom styling to OAuth popup:', e)
      }
    }

    // Try to apply styling immediately and also on load
    applyCustomStyling()
    popup.addEventListener('load', applyCustomStyling)

    // Check for popup closure
    const checkClosed = () => {
      if (popup.closed) {
        onClose()
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
      }
    }

    intervalRef.current = setInterval(checkClosed, 1000)

    // Check for URL changes (OAuth completion)
    const checkUrl = () => {
      try {
        if (popup.location.href.includes('/auth/callback')) {
          onSuccess({ url: popup.location.href })
          popup.close()
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
          }
        }
      } catch (e) {
        // Cross-origin error, ignore
      }
    }

    const urlInterval = setInterval(checkUrl, 500)

    // Cleanup
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      clearInterval(urlInterval)
      if (popup && !popup.closed) {
        popup.close()
      }
    }
  }, [url, onClose, onSuccess, onError])

  return null
} 