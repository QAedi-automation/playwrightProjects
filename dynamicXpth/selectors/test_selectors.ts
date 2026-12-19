



export class TestSelectors{
    //Xpath relative selectors
    static JOHNSCARD = "//div[@class='user-card' and @data-user='101']"
    static SARAHCARD = "//div[@class='user-card' and @data-user='102']"
    static MICHEALCARD = "//div[@class='user-card' and @data-user='103']"

    //Css selectors
    static JOHNSINPUT = "div[data-user^= '101'] > input"
    static SARAHINPUT = "div[data-user^= '102'] > input"
    static MICHEALINPUT = "div[data-user^='103'] > input"

}