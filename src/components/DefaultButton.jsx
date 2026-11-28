import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function DefaultButton(
    {
        icon, textSize = "text-sm",
        label, customColor = null, iconRotation = "",
        type = "default", submit = false, onClick
    }
) {
    const isLoading = type === "loading"
    const isDisabled = type === "disabled" || isLoading

    const styling = `
    transition cursor-pointer
    flex flex-row
    items-center justify-center
    px-3! py-1! gap-1
    text-white!
    rounded-xs

    hover:not-disabled:bg-white! 
    hover:not-disabled:text-(--bg-alt)!

    disabled:cursor-not-allowed
    disabled:opacity-50

    ${textSize}
    ${customColor ? `${customColor} border border-white/40` : 'bg-(--accent-alt)'}
    `

    switch (type) {
        case 'default':
            return (
                <button
                    className={`
                        ${styling}
                    `}
                    type={submit ? "submit" : "button"}
                    disabled={isDisabled}
                    onClick={onClick}
                >
                    <FontAwesomeIcon
                        icon={icon}
                        style={iconRotation ? { transform: `rotate(${iconRotation})` } : undefined}
                    />
                    <strong>{label}</strong>
                </button>
            )

        case 'loading':
            return (
                <button
                    className={`
                        ${styling}
                        cursor-progress
                    `}
                    disabled
                >
                    <FontAwesomeIcon
                        icon="spinner"
                        spinPulse
                    />
                    <strong>Un momento...</strong>
                </button>
            )

        default:
            return (
                <button
                    className={`
                        ${styling}
                    `}
                    type={submit ? "submit" : "button"}
                    disabled={isDisabled}
                    onClick={onClick}
                >
                    <FontAwesomeIcon
                        icon={icon}
                        style={iconRotation ? { transform: `rotate(${iconRotation})` } : undefined}
                    />
                    <strong>{label}</strong>
                </button>
            )
    }
}

export default DefaultButton