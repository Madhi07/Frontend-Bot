import React, { useState, useRef, useEffect } from "react";
import "./ChatBot.css";

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState("");

  const chatBodyRef = useRef(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  // Track current page
  useEffect(() => {
    const updateCurrentPage = () => {
      setCurrentPage(window.location.href);
    };
    updateCurrentPage();

    window.addEventListener("popstate", updateCurrentPage);
    window.addEventListener("hashchange", updateCurrentPage);

    return () => {
      window.removeEventListener("popstate", updateCurrentPage);
      window.removeEventListener("hashchange", updateCurrentPage);
    };
  }, []);

  // Replay pending interaction after navigation
  useEffect(() => {
    const pending = localStorage.getItem("pendingInteraction");
    if (pending) {
      const { xpath, fill_value, action } = JSON.parse(pending);
      setTimeout(() => {
        handleElementInteraction(xpath, fill_value, action);
        localStorage.removeItem("pendingInteraction");
      }, 1500);
    }
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setIsLoading(true);

    setMessages((prev) => [
      ...prev,
      {
        from: "user",
        text: userMessage,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);

    try {
      let response;
      try {
        response = await fetch("https://testagentapi.episyche.com/ask-enhanced", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ddt_id: "72",
            question: userMessage,
            current_page_url: currentPage,
            use_retry: true,
          }),
        });
      } catch (enhancedError) {
        console.warn("Enhanced API failed, fallback to original:", enhancedError);
        response = await fetch("https://testagentapi.episyche.com/ask", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ddt_id: "72",
            question: userMessage,
            start_url: currentPage,
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Enhanced Bot Response:", data);

      const responseData = data.response || data;
      const { answer, page_url, action, xpath, fill_value, error, context } =
        responseData;

      if (data.navigation_flow) {
        console.log(`Navigation Flow: ${data.navigation_flow}`);
      }
      if (data.current_page_url) {
        console.log(`Current Page After: ${data.current_page_url}`);
      }

      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: answer || "I found something for you.",
          xpath: xpath || "",
          action: action || "",
          fill_value: fill_value || "",
          page_url: page_url || "",
          context: context || "",
          error: error || null,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);

      // ✅ Step 1: Try current page first
      let elementFound = false;
      if (xpath && xpath.trim()) {
        const element = document.evaluate(
          xpath,
          document,
          null,
          XPathResult.FIRST_ORDERED_NODE_TYPE,
          null
        ).singleNodeValue;

        if (element) {
          elementFound = true;
          await handleElementInteraction(xpath, fill_value, action);
        }
      }

      // ✅ Step 2: If not found, navigate
      if (!elementFound && page_url && page_url !== currentPage && page_url !== "") {
        console.log(`Navigating to: ${page_url}`);

        localStorage.setItem(
          "pendingInteraction",
          JSON.stringify({ xpath, fill_value, action })
        );

        setTimeout(() => {
          window.location.href = page_url;
        }, 500);

        setCurrentPage(page_url);

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: `I found relevant information on another page. Navigating to: ${page_url}`,
            page_url: page_url,
            isNavigation: true,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching response:", error);
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Sorry, I encountered an error. Please try again.",
          error: true,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleElementInteraction = async (xpath, fillValue, action) => {
    try {
      let cleanedXPath = xpath.trim();
      const xpathMatch = xpath.match(/<--\s*XPath:\s*([^>]+)\s*-->/);
      if (xpathMatch) {
        cleanedXPath = xpathMatch[1].trim();
      }

      console.log(`Attempting XPath: ${cleanedXPath}`);

      const element = document.evaluate(
        cleanedXPath,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      ).singleNodeValue;

      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.style.outline = "3px solid #4CAF50";
        element.style.outlineOffset = "2px";

        await handleElementByType(element, fillValue, action, cleanedXPath);

        setTimeout(() => {
          element.style.outline = "";
          element.style.outlineOffset = "";
        }, 2000);
      } else {
        console.warn("Element not found:", cleanedXPath);
        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: `I couldn't find the element "${action || "requested element"}".`,
            isWarning: true,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      }
    } catch (err) {
      console.error("XPath error:", err);
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "I found the element but couldn’t interact with it.",
          isWarning: true,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    }
  };

  const handleElementByType = async (element, fillValue, action, xpath) => {
    const tagName = element.tagName.toLowerCase();
    const type = element.type?.toLowerCase();

    switch (tagName) {
      case "select":
        await handleSelectElement(element, fillValue);
        break;
      case "input":
        await handleInputElement(element, fillValue, type);
        break;
      case "textarea":
        await handleTextareaElement(element, fillValue);
        break;
      case "button":
      case "a":
        await handleClickableElement(element, action);
        break;
      default:
        if (element.onclick || element.getAttribute("onclick")) {
          element.click();
        } else if (fillValue) {
          element.value = fillValue;
          element.dispatchEvent(new Event("input", { bubbles: true }));
        }
        break;
    }
  };

  const handleSelectElement = async (element, fillValue) => {
    let optionFound = false;
    for (let option of element.options) {
      if (option.text === fillValue || option.value === fillValue) {
        option.selected = true;
        optionFound = true;
        break;
      }
    }
    element.dispatchEvent(new Event("change", { bubbles: true }));
    if (!optionFound) {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: `Option "${fillValue}" not found in dropdown.`,
          isWarning: true,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    }
  };

  const handleInputElement = async (element, fillValue, type) => {
    if (type === "radio" || type === "checkbox") {
      element.checked = true;
      element.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (type === "submit") {
      element.click();
    } else if (fillValue) {
      element.value = fillValue;
      element.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  const handleTextareaElement = async (element, fillValue) => {
    if (fillValue) {
      element.value = fillValue;
      element.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  const handleClickableElement = async (element, action) => {
    element.click();
  };

  const clearChat = () => setMessages([]);

  const handleNavigation = (url) => {
    if (url && url !== window.location.href) {
      window.location.href = url;
    }
  };

  return (
    <div className="chatbox-container">
      <button
        className="chatbox-toggle from-primary bg-gradient-to-r to-accent"
        onClick={() => setIsOpen(!isOpen)}
        title={isOpen ? "Close Chat" : "Open Chat"}
      >
        {isOpen ? "✖" : "💬"}
      </button>

      {isOpen && (
        <div className="chatbox">
          <div className="chatbox-header from-primary bg-gradient-to-r to-accent">
            <span>AI Assistant</span>
            <button onClick={clearChat} className="clear-btn" title="Clear Chat">
              🗑️
            </button>
          </div>

          <div className="chatbox-body" ref={chatBodyRef}>
            {messages.length === 0 && (
              <div className="welcome-message">
                <p>👋 Hi! How can I can help you?</p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`message ${msg.from} ${
                  msg.error ? "error" : ""
                } ${msg.isWarning ? "warning" : ""} ${
                  msg.isNavigation ? "navigation" : ""
                }`}
              >
                <div className="message-content">
                  <div className="message-text">
                    {msg.from === "user"
                      ? `> ${msg.text}`
                      : `🤖 ${msg.text}`}
                  </div>
                  {msg.timestamp && (
                    <div className="message-time">{msg.timestamp}</div>
                  )}
                </div>
                {msg.isNavigation && msg.page_url && (
                  <div className="navigation-info">
                    <div className="page-info">📍 Suggested Page: {msg.page_url}</div>
                    <button
                      className="navigate-btn"
                      onClick={() => handleNavigation(msg.page_url)}
                      title="Navigate to this page"
                    >
                      🚀 Go to Page
                    </button>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="message bot loading">
                <div className="message-content">
                  <div className="message-text">
                    🤖 Thinking...
                    <div className="loading-dots">
                      <span>.</span>
                      <span>.</span>
                      <span>.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="chatbox-input">
            <input
              type="text"
              value={input}
              placeholder="Ask me something..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && !e.shiftKey && handleSend()
              }
              disabled={isLoading}
            />
            <button
              className="from-primary bg-gradient-to-r to-accent"
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? "..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
