import { Container, ScheduleBottom, ScheduleBottomContainer, ScheduleBottomIcon, ScheduleBottomTitle, ScheduleTop, ScheduleTopAvatar, ScheduleTopDescription, ScheduleTopIcon, ScheduleTopLabel, ScheduleTopTitle } from "./style"

export const ScheduleCard = () => {
    return (
        <Container>
            <ScheduleTop>
                <ScheduleTopAvatar />
                <ScheduleTopTitle>
                    <ScheduleTopLabel>Dr. Imran Sayahir</ScheduleTopLabel>
                    <ScheduleTopDescription>General Doctor</ScheduleTopDescription>
                </ScheduleTopTitle>
                <ScheduleTopIcon />
            </ScheduleTop>
            <ScheduleBottom>
                <ScheduleBottomContainer>
                    <ScheduleBottomIcon />
                    <ScheduleBottomTitle></ScheduleBottomTitle>
                </ScheduleBottomContainer>
            </ScheduleBottom>
        </Container>
    )
}