interface TitleProps {
    className?: string;
}

export function Title({ className = "" }: TitleProps) {
    return (
        <section className={className}>
            <div className={"title-padding"}>
                <p className={"title"}>Customer Support</p>
                <p className={"subtitle"}>How can we help?</p>
            </div>
        </section>
    );
}
